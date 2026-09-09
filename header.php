<!doctype html>
<html <?php language_attributes(); ?>>

<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <?php wp_head(); ?>
    <meta name="theme-color" content="FFF">
</head>

<body <?php body_class('color-mode-light nav-is-open'); ?> data-barba="wrapper">
    <?php wp_body_open(); ?>
    <h1 class="site-title">lab.romaingranai.xyz</h1>
    <!-- <ul
        style="
            font-size: 5vw;
            position: fixed;
            bottom: 10px;
            left: 10px;
            z-index: 1000;
            /* color: white; */
            color: black;
            margin: 0;
            line-height: 1.2;
            /* mix-blend-mode: exclusion; */
            font-weight: bold;
            /* transform: rotate(-90deg); */
            list-style-type: none;
            margin: 0;
            /* writing-mode: sideways-lr;
  text-orientation: mixed; */
        "
    >
        <li>TOOL</li>
        <li>WEBSITE</li>
        <li>TYPOGRAPHY</li>
    </ul> -->
    <!-- <div class="logo"><a href="#" Title="lab.romaingranai.xyx">lab.romaingranai.xyx</a></div>
    <button class="nav-trigger" title="MENU">MENU</button> -->

    <!-- <nav class="nav nav--is-closed"> -->
    <!-- <button class="nav-btn nav-btn--about" style="--color: red; --i: 1">About</button> -->

    <!-- <a class="nav-btn nav-btn--about" style="--color: red; --i: 1" href="http://lab.romaingranai:8888/sample-page/" >Yo</a>
       <button class="nav-btn nav-btn--contact" style="--color: green; --i: 2">Contact</button>
       <button class="nav-btn nav-btn--switch" style="--color: orange; --i: 4">Switch</button>
       <a href="https://medium.com/@romain_granai" target="_blank" class="nav-btn nav-btn--journal" title="Journal" style="--color: blue; --i: 3">Journal</a> -->
    <!-- </nav> -->

    <div class="topbar">

        <a href="#" class="topbar__site-title">Romain Granai</a>

        <button class="nav-trigger">
            <div class="burger">
                <span class="burger__bar burger__bar--top"></span>
                <span class="burger__bar burger__bar--center"></span>
                <span class="burger__bar burger__bar--bottom"></span>
            </div>
        </button>

        <nav class="topbar__nav">
            <ul class="topbar__filters">
                <?php
                $types = get_terms( array( 'taxonomy' => 'type', 'hide_empty' => true ) );
                if ( $types && ! is_wp_error( $types ) ) :
                    foreach ( $types as $type ) : ?>
                        <li><button data-filter="<?php echo esc_attr( $type->slug ); ?>"><?php echo esc_html( $type->name ); ?></button></li>
                    <?php endforeach;
                endif;

                $uncategorised_query = new WP_Query( array(
                    'post_type'      => 'project',
                    'posts_per_page' => 1,
                    'fields'         => 'ids',
                    'tax_query'      => array(
                        array(
                            'taxonomy' => 'type',
                            'operator' => 'NOT EXISTS',
                        ),
                    ),
                ) );

                if ( $uncategorised_query->have_posts() ) : ?>
                    <li><button data-filter="uncategorised">Uncategorised</button></li>
                <?php endif; ?>
            </ul>

            <ul class="topbar__menu">
                <li><a href="<?php echo esc_url( home_url( '/sample-page/' ) ); ?>">info</a></li>
            </ul>

            <ul class="topbar__display-setting">
                <!-- <li><button class="nav-btn--switch">text</button></li> -->
                <!-- <li><button class="nav-btn--color-mode">color</button></li> -->
            </ul>
        </nav>

    </div>
    
    <?php
        $big_nav_index = 1;
        $is_home = is_front_page();
        $types = get_terms( array( 'taxonomy' => 'type', 'hide_empty' => true ) );

        if ( $types && ! is_wp_error( $types ) ) :
            foreach ( $types as $type ) : ?>
                <button class="big-nav-item<?php if ( ! $is_home ) echo ' is-disabled'; ?>" data-rel="<?php echo esc_attr( $type->slug ); ?>" data-filter="<?php echo esc_attr( $type->slug ); ?>" <?php if ( ! $is_home ) echo 'disabled aria-disabled="true"'; ?> style="--i: <?php echo esc_attr( $big_nav_index++ ); ?>;"><span><?php echo esc_html( $type->name ); ?></span></button>
            <?php endforeach;
        endif;

        $uncategorised_query = new WP_Query( array(
            'post_type'      => 'project',
            'posts_per_page' => 1,
            'fields'         => 'ids',
            'tax_query'      => array(
                array(
                    'taxonomy' => 'type',
                    'operator' => 'NOT EXISTS',
                ),
            ),
        ) );

        if ( $uncategorised_query->have_posts() ) : ?>
            <button class="big-nav-item<?php if ( ! $is_home ) echo ' is-disabled'; ?>" data-rel="uncategorised" data-filter="uncategorised" <?php if ( ! $is_home ) echo 'disabled aria-disabled="true"'; ?> style="--i: <?php echo esc_attr( $big_nav_index++ ); ?>;"><span>Uncategorised</span></button>
    <?php endif; ?>

    <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="big-nav-item<?php if ( $is_home ) echo ' is-active'; ?>" data-rel="work" style="--i: <?php echo esc_attr( $big_nav_index++ ); ?>;"><span>Work</span></a>
    <a href="<?php echo esc_url( home_url( '/info/' ) ); ?>" class="big-nav-item<?php if ( ! $is_home ) echo ' is-active'; ?>" data-rel="info" style="--i: <?php echo esc_attr( $big_nav_index++ ); ?>;"><span>Info</span></a>
    <button class="big-nav-item nav-btn--switch<?php if ( ! $is_home ) echo ' is-disabled'; ?>" data-rel="media-view" <?php if ( ! $is_home ) echo 'disabled aria-disabled="true"'; ?> style="--i: <?php echo esc_attr( $big_nav_index++ ); ?>;"><span>Media View</span></button>
    <button class="big-nav-item nav-btn--color-mode" data-rel="light-mode" style="--i: <?php echo esc_attr( $big_nav_index++ ); ?>;"><span>Dark Mode</span></button>


    <div class="big-nav-fake">
        <ul>
                <?php
        $types = get_terms( array( 'taxonomy' => 'type', 'hide_empty' => true ) );
        if ( $types && ! is_wp_error( $types ) ) :
            foreach ( $types as $type ) : ?>
                <li><button class="<?php if ( ! $is_home ) echo 'is-disabled'; ?>" data-rel="<?php echo esc_attr( $type->slug ); ?>" data-filter="<?php echo esc_attr( $type->slug ); ?>" <?php if ( ! $is_home ) echo 'disabled aria-disabled="true"'; ?>><span><?php echo esc_html( $type->name ); ?></span></button></li>
            <?php endforeach;
        endif;

        $uncategorised_query = new WP_Query( array(
            'post_type'      => 'project',
            'posts_per_page' => 1,
            'fields'         => 'ids',
            'tax_query'      => array(
                array(
                    'taxonomy' => 'type',
                    'operator' => 'NOT EXISTS',
                ),
            ),
        ) );

        if ( $uncategorised_query->have_posts() ) : ?>
            <li><button class="<?php if ( ! $is_home ) echo 'is-disabled'; ?>" data-rel="uncategorised" data-filter="uncategorised" <?php if ( ! $is_home ) echo 'disabled aria-disabled="true"'; ?>><span>Uncategorised</span></button></li>
    <?php endif; ?>
        </ul>
        <ul>
            <li><button class="<?php if ( $is_home ) echo 'is-active'; ?>" data-rel="work"><span>Work</span></button></li>
            <li><button class="<?php if ( ! $is_home ) echo 'is-active'; ?>" data-rel="info"><span>Info</span></button></li>
        </ul>

        <ul>
            <li><button class="<?php if ( ! $is_home ) echo 'is-disabled'; ?>" data-rel="media-view" <?php if ( ! $is_home ) echo 'disabled aria-disabled="true"'; ?>><span>Media View</span></button></li>
            <li><button data-rel="light-mode"><span>Dark Mode</span></button></li>
        </ul>
    </div>

    <div class="curtain"></div>
