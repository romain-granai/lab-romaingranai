<?php
$args = array(
    'post_type'         => 'project',
    'posts_per_page'    => -1,
    'order'             => 'ASC',
	// 'orderby' => 'rand'
);
$projects = new WP_Query( $args ); ?>

<?php if ( $projects->have_posts() ) : ?>

<div class="grid-gallery grid-gallery--not-ready">
    <div class="grid-gallery__content-wrapper" >
        <div class="grid-gallery__scroll-content">

            <?php while ( $projects->have_posts() ) : $projects->the_post();
                $index = $projects->current_post + 1;
                $id = get_the_ID();
                $mainImg = get_field('main_image');
                $title = get_the_title();
                $video = get_field('project_video');
                $stacks = get_field('stacks');
                $time = get_field('time');
                $location = get_field('location');
                $jsonUrl = get_site_url() . '/wp-json/wp/v2/project/'. $id .'?acf_format=standard';
            ?>

            <div class="grid-gallery__item">
                <a href="<?php echo $jsonUrl; ?>" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="<?php echo $index; ?>.&nbsp"><?php echo $title; ?></h2></a>
                <p class="grid-gallery__item__stacks"><?php echo $stacks; ?></p>
                <span class="grid-gallery__item__year"><?php echo $time; ?></span>
                <span class="grid-gallery__item__geo"><?php echo $location; ?></span>
                <?php if($mainImg): 
                    $url = $mainImg['sizes']['large'];
                    $alt = $mainImg['alt']; 
                ?>
                    <img src="<?php echo $url; ?>" alt="<?php echo $alt; ?>" class="grid-gallery__img">
                <?php endif; ?>
            </div>

            <?php endwhile; ?>

        </div>
    </div>
</div>

<?php endif; ?>

<!-- <div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="2.&nbsp">Amet consectetur adipisicing</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2023 - 2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="3.&nbsp">Elit. Nostrum voluptas</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2019</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="4.&nbsp">Nisi facere corrupti</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2017</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="5.&nbsp">Optio quasi nobis quis</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="6.&nbsp">Iste doloribus repudiandae</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="7.&nbsp">Illum ducimus quam</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="8.&nbsp">Eaque, perspiciatis</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="9.&nbsp">Itaque deserunt ipsam</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="10.&nbsp">Aut accusamus</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="11.&nbsp">Lorem ipsum dolor sit amet</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="12.&nbsp">Consectetur adipisicing elit.</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="13.&nbsp">Unde recusandae velit</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="14.&nbsp">Esse cupiditate!</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="15.&nbsp">Ducimus nulla asperiores</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="16.&nbsp">Explicabo velit assumenda</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="17.&nbsp">Similique cumque</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="18.&nbsp">Doloribus architecto culpa</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="19.&nbsp">Provident</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="20.&nbsp">Omnis sunt quam, esse rem.</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="21.&nbsp">Ducimus nulla asperiores</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="22.&nbsp">Explicabo velit assumenda</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="23.&nbsp">Similique cumque</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="24.&nbsp">Doloribus architecto culpa</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div>
<div class="grid-gallery__item">
    <a href="#" class="grid-gallery__link"><h2 class="grid-gallery__item__title" data-i="25.&nbsp">Provident</h2></a>
    <p class="grid-gallery__item__stacks">html, css, javascript</p>
    <span class="grid-gallery__item__year">2024</span>
    <span class="grid-gallery__item__geo">51.5072° N, 0.1276° W</span>
</div> -->