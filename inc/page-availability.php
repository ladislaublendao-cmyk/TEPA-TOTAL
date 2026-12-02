<?php
/**
 * TEPA Performance Award 2026 ("Light Up") — Backend Page Availability Controls
 *
 * Provides server-side availability toggles, HTTP 503 enforcement on template_redirect,
 * branded unavailable HTML output, and authenticated WP-Admin REST endpoints.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Return the list of controllable public TEPA page slugs.
 *
 * @return string[]
 */
function tepa_get_controllable_pages() {
	return array( 'quiz', 'vote', 'live', 'live_quiz_qr', 'live_vote_qr', 'live_voting', 'live_winner' );
}

/**
 * Read current page availability flags and custom notice message from WP options.
 *
 * @return array<string,bool|string>
 */
function tepa_get_page_availability() {
	return array(
		'quiz'         => (bool) get_option( 'tepa_page_quiz_enabled', 1 ),
		'vote'         => (bool) get_option( 'tepa_page_vote_enabled', 1 ),
		'live'         => (bool) get_option( 'tepa_page_live_enabled', 1 ),
		'live_quiz_qr' => (bool) get_option( 'tepa_page_live_quiz_qr_enabled', 1 ),
		'live_vote_qr' => (bool) get_option( 'tepa_page_live_vote_qr_enabled', 1 ),
		'live_voting'  => (bool) get_option( 'tepa_page_live_voting_enabled', 1 ),
		'live_winner'  => (bool) get_option( 'tepa_page_live_winner_enabled', 1 ),
		'message'      => (string) get_option( 'tepa_page_unavailable_message', '' ),
	);
}

/**
 * Check whether a given TEPA view slug is currently available.
 *
 * @param string $page_slug View slug ('quiz', 'vote', 'live').
 * @return bool
 */
function tepa_is_page_available( $page_slug ) {
	$slug = sanitize_key( (string) $page_slug );
	if ( ! in_array( $slug, tepa_get_controllable_pages(), true ) ) {
		return true;
	}
	$avail = tepa_get_page_availability();
	return ! empty( $avail[ $slug ] );
}

/**
 * Enable or disable a controllable TEPA page in WordPress options.
 *
 * @param string $page_slug View slug ('quiz', 'vote', 'live').
 * @param bool   $enabled   True to allow access, false to serve HTTP 503.
 * @return array{quiz:bool,vote:bool,live:bool,message:string}
 */
function tepa_set_page_availability( $page_slug, $enabled ) {
	$slug = sanitize_key( (string) $page_slug );
	if ( in_array( $slug, tepa_get_controllable_pages(), true ) ) {
		update_option( 'tepa_page_' . $slug . '_enabled', $enabled ? 1 : 0, true );
	}
	return tepa_get_page_availability();
}

/**
 * Update the optional custom message shown when a page is unavailable.
 *
 * @param string $message Custom notice text (max 280 chars).
 * @return array{quiz:bool,vote:bool,live:bool,message:string}
 */
function tepa_set_page_unavailable_message( $message ) {
	$clean = sanitize_textarea_field( trim( (string) $message ) );
	if ( function_exists( 'mb_substr' ) ) {
		$clean = mb_substr( $clean, 0, 280 );
	} else {
		$clean = substr( $clean, 0, 280 );
	}
	update_option( 'tepa_page_unavailable_message', $clean, true );
	return tepa_get_page_availability();
}

/**
 * Map a Live Screen ?stage= query parameter to its controllable scene slug.
 *
 * @param string $stage Raw stage query value.
 * @return string|null Controllable scene slug or null if unknown/omitted.
 */
function tepa_resolve_live_stage_key( $stage ) {
	$map = array(
		'quiz_qr'       => 'live_quiz_qr',
		'vote_qr'       => 'live_vote_qr',
		'live_voting'   => 'live_voting',
		'winner_reveal' => 'live_winner',
		'winner'        => 'live_winner',
	);
	$clean = sanitize_key( (string) $stage );
	return isset( $map[ $clean ] ) ? $map[ $clean ] : null;
}

/**
 * Detect which public TEPA page or live scene is being requested on the frontend.
 *
 * @return string|null View/scene slug or null for non-TEPA/admin requests.
 */
function tepa_detect_current_tepa_page() {
	if ( is_admin() || ( function_exists( 'wp_doing_ajax' ) && wp_doing_ajax() ) || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
		return null;
	}

	$view = isset( $_GET['view'] ) ? sanitize_key( wp_unslash( $_GET['view'] ) ) : '';
	if ( 'admin' === $view || 'backoffice' === $view ) {
		return null;
	}

	$detected = null;
	if ( in_array( $view, tepa_get_controllable_pages(), true ) ) {
		$detected = $view;
	} elseif ( is_page_template( 'template-quiz.php' ) || is_page( 'quiz' ) ) {
		$detected = 'quiz';
	} elseif ( is_page_template( 'template-vote.php' ) || is_page( 'vote' ) ) {
		$detected = 'vote';
	} elseif ( is_page_template( 'template-live.php' ) || is_page( 'live' ) ) {
		$detected = 'live';
	} elseif ( is_front_page() || is_home() ) {
		$detected = 'vote';
	}

	if ( 'live' === $detected ) {
		if ( ! tepa_is_page_available( 'live' ) ) {
			return 'live';
		}
		$stage_raw = isset( $_GET['stage'] ) ? wp_unslash( $_GET['stage'] ) : '';
		$scene_key = tepa_resolve_live_stage_key( $stage_raw );
		if ( null !== $scene_key ) {
			return $scene_key;
		}
	}

	return $detected;
}

/**
 * Render a self-contained branded HTML5 503 Unavailable response without frontend JS bundles.
 *
 * @param string $page_slug View or scene slug.
 */
function tepa_render_unavailable_page( $page_slug ) {
	$labels = array(
		'quiz'         => 'Welcome Quiz',
		'vote'         => 'Live Voting',
		'live'         => 'Auditorium Live Screen',
		'live_quiz_qr' => 'Welcome Quiz QR Screen',
		'live_vote_qr' => 'Voting QR Screen',
		'live_voting'  => 'Live Voting Screen',
		'live_winner'  => 'Winner Reveal Screen',
	);
	$page_label = isset( $labels[ $page_slug ] ) ? $labels[ $page_slug ] : 'TEPA 2026';

	$avail      = tepa_get_page_availability();
	$custom_msg = trim( (string) $avail['message'] );
	$body_msg   = '' !== $custom_msg
		? $custom_msg
		: 'This page is temporarily unavailable. Please check back shortly or follow the instructions on the auditorium screen.';

	$assets_uri   = trailingslashit( get_template_directory_uri() ) . 'assets/images/';
	$lightup_logo = esc_url( $assets_uri . 'light-up-logo.png' );
	$te_logo      = esc_url( $assets_uri . 'totalenergies-logo.png' );
	$is_admin     = is_user_logged_in() && current_user_can( 'manage_options' );
	$admin_url    = esc_url( admin_url( 'admin.php?page=tepa-award-2026' ) );
	?>
<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
	<meta name="robots" content="noindex, nofollow">
	<title><?php echo esc_html( $page_label ); ?> · Unavailable · TEPA 2026</title>
	<style>
		* { box-sizing: border-box; }
		html, body {
			margin: 0;
			padding: 0;
			min-height: 100%;
			background: #0B0C14;
			color: #FFFFFF;
			font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
		}
		.tepa-unavail-wrap {
			min-height: 100vh;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			padding: 28px 18px;
			background: radial-gradient(circle at 50% 15%, rgba(247, 123, 57, 0.14), transparent 55%), #0B0C14;
		}
		.tepa-unavail-card {
			width: 100%;
			max-width: 460px;
			background: #141624;
			border: 1px solid rgba(255, 255, 255, 0.1);
			border-radius: 22px;
			overflow: hidden;
			box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
			text-align: center;
		}
		.tepa-unavail-rainbow {
			height: 5px;
			background: linear-gradient(90deg, #F77B39 0%, #8F4F9E 28%, #2194D4 55%, #64BD75 78%, #FFD239 100%);
		}
		.tepa-unavail-body {
			padding: 34px 28px 30px;
		}
		.tepa-unavail-lu {
			height: 44px;
			width: auto;
			margin: 0 auto 18px;
			display: block;
		}
		.tepa-unavail-pill {
			display: inline-block;
			padding: 5px 12px;
			border-radius: 999px;
			background: rgba(255, 210, 57, 0.14);
			border: 1px solid rgba(255, 210, 57, 0.35);
			color: #FFD239;
			font-size: 11px;
			font-weight: 700;
			letter-spacing: 0.1em;
			text-transform: uppercase;
			margin-bottom: 14px;
		}
		.tepa-unavail-title {
			margin: 0 0 12px;
			font-size: 22px;
			font-weight: 800;
			line-height: 1.25;
			color: #FFFFFF;
		}
		.tepa-unavail-msg {
			margin: 0;
			font-size: 14.5px;
			line-height: 1.6;
			color: #C7C9D9;
		}
		.tepa-unavail-admin {
			display: inline-block;
			margin-top: 22px;
			padding: 9px 16px;
			border-radius: 10px;
			background: rgba(255, 255, 255, 0.08);
			border: 1px solid rgba(255, 255, 255, 0.16);
			color: #FFFFFF;
			text-decoration: none;
			font-size: 13px;
			font-weight: 600;
		}
		.tepa-unavail-admin:hover {
			background: rgba(255, 255, 255, 0.14);
		}
		.tepa-unavail-footer {
			padding: 16px 24px 18px;
			border-top: none;
			background: #FFFFFF;
		}
		.tepa-unavail-te {
			height: 32px;
			width: auto;
			display: block;
			margin: 0 auto;
		}
	</style>
</head>
<body>
	<main class="tepa-unavail-wrap">
		<section class="tepa-unavail-card" role="status" aria-live="polite">
			<div class="tepa-unavail-rainbow"></div>
			<div class="tepa-unavail-body">
				<img class="tepa-unavail-lu" src="<?php echo $lightup_logo; ?>" alt="LIGHT UP">
				<div class="tepa-unavail-pill"><?php echo esc_html( $page_label ); ?></div>
				<h1 class="tepa-unavail-title">Page Currently Unavailable</h1>
				<p class="tepa-unavail-msg"><?php echo nl2br( esc_html( $body_msg ) ); ?></p>
				<?php if ( $is_admin ) : ?>
					<a class="tepa-unavail-admin" href="<?php echo $admin_url; ?>">Open TEPA Admin Console →</a>
				<?php endif; ?>
			</div>
			<footer class="tepa-unavail-footer">
				<img class="tepa-unavail-te" src="<?php echo $te_logo; ?>" alt="TotalEnergies">
			</footer>
		</section>
	</main>
</body>
</html>
	<?php
}

/**
 * Enforce server-side HTTP 503 availability guard before rendering any TEPA public view.
 */
function tepa_guard_page_availability() {
	$view = tepa_detect_current_tepa_page();
	if ( null !== $view && ! tepa_is_page_available( $view ) ) {
		status_header( 503 );
		nocache_headers();
		header( 'Retry-After: 300' );
		header( 'X-Robots-Tag: noindex, nofollow' );
		header( 'Content-Type: text/html; charset=UTF-8' );
		tepa_render_unavailable_page( $view );
		exit;
	}
}
add_action( 'template_redirect', 'tepa_guard_page_availability', 1 );

/**
 * Permission callback for page availability REST endpoints.
 *
 * @return bool
 */
function tepa_rest_can_manage_pages() {
	return is_user_logged_in() && current_user_can( 'manage_options' );
}

/**
 * REST callback: GET /wp-json/tepa/v1/page-availability
 *
 * @return WP_REST_Response
 */
function tepa_rest_get_page_availability() {
	return new WP_REST_Response(
		array(
			'ok'    => true,
			'pages' => tepa_get_page_availability(),
		),
		200
	);
}

/**
 * REST callback: POST /wp-json/tepa/v1/page-availability
 *
 * @param WP_REST_Request $request Incoming REST request.
 * @return WP_REST_Response
 */
function tepa_rest_update_page_availability( WP_REST_Request $request ) {
	$params = $request->get_json_params();
	if ( ! is_array( $params ) || empty( $params ) ) {
		$params = $request->get_params();
	}
	if ( ! is_array( $params ) ) {
		$params = array();
	}

	foreach ( tepa_get_controllable_pages() as $slug ) {
		if ( array_key_exists( $slug, $params ) ) {
			tepa_set_page_availability( $slug, (bool) $params[ $slug ] );
		}
	}

	if ( array_key_exists( 'message', $params ) ) {
		tepa_set_page_unavailable_message( (string) $params['message'] );
	}

	return new WP_REST_Response(
		array(
			'ok'    => true,
			'pages' => tepa_get_page_availability(),
		),
		200
	);
}
