<?php get_header(); ?>
    <h1 class="site-title">lab.romaingranai.xyz</h1>
    <div class="logo"><a href="#">lab.romaingranai.xyx</a></div>
    <button class="nav-trigger">Menu</button>
    
    <nav class="nav nav--is-closed">
       <button class="nav__btn nav__btn--about" style="--color: red">About</button>
       <button class="nav__btn nav__btn--contact" style="--color: green">Contact</button>
       <button class="nav__btn nav__btn--journal" style="--color: green">Journal</button>
    </nav>

    <div class="curtain"></div>

    <?php get_template_part('template-parts/grid'); ?>
    <?php get_template_part('template-parts/slider'); ?>

    <div class="preview" id="preview">
        
    </div>
<?php get_footer(); ?>