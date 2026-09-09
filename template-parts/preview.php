<?php
$args = array(
    'post_type'         => 'project',
    'posts_per_page'    => -1,
    'order'             => 'ASC',
	// 'orderby' => 'rand'
);
$projects = new WP_Query( $args ); ?>



<svg class="svg-mask" viewBox="0 0 16 9" aria-hidden="true">
	<defs>
	<mask id="gridMaskShow" maskUnits="objectBoundingBox" maskContentUnits="objectBoundingBox">
			<rect x="0" y="0" width="1" height="1" fill="black" />

			<!-- row 0 -->
			<rect class="mask-rect" x="0" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.0625" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.125" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.1875" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.25" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.3125" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.375" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.4375" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5625" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.625" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.6875" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.75" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.8125" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.875" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.9375" y="0" width="0.0625" height="0.1111111111" />

			<!-- row 1 -->
			<rect class="mask-rect" x="0" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.0625" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.125" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.1875" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.25" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.3125" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.375" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.4375" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5625" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.625" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.6875" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.75" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.8125" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.875" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.9375" y="0.1111111111" width="0.0625" height="0.1111111111" />

			<!-- row 2 -->
			<rect class="mask-rect" x="0" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.0625" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.125" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.1875" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.25" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.3125" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.375" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.4375" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5625" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.625" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.6875" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.75" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.8125" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.875" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.9375" y="0.2222222222" width="0.0625" height="0.1111111111" />

			<!-- row 3 -->
			<rect class="mask-rect" x="0" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.0625" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.125" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.1875" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.25" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.3125" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.375" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.4375" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5625" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.625" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.6875" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.75" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.8125" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.875" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.9375" y="0.3333333333" width="0.0625" height="0.1111111111" />

			<!-- row 4 -->
			<rect class="mask-rect" x="0" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.0625" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.125" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.1875" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.25" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.3125" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.375" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.4375" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5625" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.625" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.6875" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.75" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.8125" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.875" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.9375" y="0.4444444444" width="0.0625" height="0.1111111111" />

			<!-- row 5 -->
			<rect class="mask-rect" x="0" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.0625" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.125" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.1875" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.25" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.3125" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.375" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.4375" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5625" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.625" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.6875" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.75" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.8125" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.875" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.9375" y="0.5555555556" width="0.0625" height="0.1111111111" />

			<!-- row 6 -->
			<rect class="mask-rect" x="0" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.0625" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.125" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.1875" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.25" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.3125" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.375" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.4375" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5625" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.625" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.6875" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.75" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.8125" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.875" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.9375" y="0.6666666667" width="0.0625" height="0.1111111111" />

			<!-- row 7 -->
			<rect class="mask-rect" x="0" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.0625" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.125" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.1875" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.25" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.3125" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.375" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.4375" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5625" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.625" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.6875" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.75" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.8125" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.875" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.9375" y="0.7777777778" width="0.0625" height="0.1111111111" />

			<!-- row 8 -->
			<rect class="mask-rect" x="0" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.0625" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.125" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.1875" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.25" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.3125" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.375" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.4375" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5625" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.625" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.6875" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.75" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.8125" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.875" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.9375" y="0.8888888889" width="0.0625" height="0.1111111111" />
</mask>
	<mask id="gridMaskHide" maskUnits="objectBoundingBox" maskContentUnits="objectBoundingBox">
			<rect x="0" y="0" width="1" height="1" fill="black" />

			<!-- row 0 -->
			<rect class="mask-rect" x="0" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.0625" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.125" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.1875" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.25" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.3125" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.375" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.4375" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5625" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.625" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.6875" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.75" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.8125" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.875" y="0" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.9375" y="0" width="0.0625" height="0.1111111111" />

			<!-- row 1 -->
			<rect class="mask-rect" x="0" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.0625" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.125" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.1875" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.25" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.3125" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.375" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.4375" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5625" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.625" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.6875" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.75" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.8125" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.875" y="0.1111111111" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.9375" y="0.1111111111" width="0.0625" height="0.1111111111" />

			<!-- row 2 -->
			<rect class="mask-rect" x="0" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.0625" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.125" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.1875" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.25" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.3125" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.375" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.4375" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5625" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.625" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.6875" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.75" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.8125" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.875" y="0.2222222222" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.9375" y="0.2222222222" width="0.0625" height="0.1111111111" />

			<!-- row 3 -->
			<rect class="mask-rect" x="0" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.0625" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.125" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.1875" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.25" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.3125" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.375" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.4375" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5625" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.625" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.6875" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.75" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.8125" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.875" y="0.3333333333" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.9375" y="0.3333333333" width="0.0625" height="0.1111111111" />

			<!-- row 4 -->
			<rect class="mask-rect" x="0" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.0625" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.125" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.1875" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.25" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.3125" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.375" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.4375" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5625" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.625" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.6875" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.75" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.8125" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.875" y="0.4444444444" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.9375" y="0.4444444444" width="0.0625" height="0.1111111111" />

			<!-- row 5 -->
			<rect class="mask-rect" x="0" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.0625" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.125" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.1875" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.25" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.3125" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.375" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.4375" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5625" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.625" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.6875" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.75" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.8125" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.875" y="0.5555555556" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.9375" y="0.5555555556" width="0.0625" height="0.1111111111" />

			<!-- row 6 -->
			<rect class="mask-rect" x="0" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.0625" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.125" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.1875" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.25" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.3125" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.375" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.4375" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5625" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.625" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.6875" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.75" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.8125" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.875" y="0.6666666667" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.9375" y="0.6666666667" width="0.0625" height="0.1111111111" />

			<!-- row 7 -->
			<rect class="mask-rect" x="0" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.0625" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.125" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.1875" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.25" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.3125" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.375" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.4375" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5625" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.625" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.6875" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.75" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.8125" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.875" y="0.7777777778" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.9375" y="0.7777777778" width="0.0625" height="0.1111111111" />

			<!-- row 8 -->
			<rect class="mask-rect" x="0" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.0625" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.125" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.1875" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.25" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.3125" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.375" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.4375" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.5625" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.625" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.6875" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.75" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.8125" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.875" y="0.8888888889" width="0.0625" height="0.1111111111" />
			<rect class="mask-rect" x="0.9375" y="0.8888888889" width="0.0625" height="0.1111111111" />
		</mask>
	</defs>
</svg>

<?php if ( $projects->have_posts() ) : ?>

    <div class="preview">
        <?php while ( $projects->have_posts() ) : $projects->the_post();
            $mediaType = get_field('preview_media');
            $media = $mediaType == 'video' ? get_field('preview_video') : get_field('preview_image');

            $mediaId     = ! empty( $media['ID'] ) ? absint( $media['ID'] ) : 0;
            $mediaUrl    = $media['url'] ?? '';
            $mediaWidth  = $media['width']  ?? null;
            $mediaHeight = $media['height'] ?? null;
            $imageSrc    = $mediaUrl;
            $imageSrcset = '';

            if ( ( ! $mediaWidth || ! $mediaHeight ) && $mediaId ) {
                $attachmentMeta = wp_get_attachment_metadata( $mediaId );
                if ( $attachmentMeta ) {
                    $mediaWidth  = $attachmentMeta['width']  ?? $mediaWidth;
                    $mediaHeight = $attachmentMeta['height'] ?? $mediaHeight;
                }
            }

            if ( 'video' !== $mediaType && $mediaId ) {
                $imageData = wp_get_attachment_image_src( $mediaId, 'large' );
                if ( $imageData ) {
                    $imageSrc    = $imageData[0];
                    $mediaWidth  = $imageData[1];
                    $mediaHeight = $imageData[2];
                }

                $imageSrcset = wp_get_attachment_image_srcset( $mediaId, 'large' ) ?: '';
            }

            $mediaWidth  = $mediaWidth  ?: 0;
            $mediaHeight = $mediaHeight ?: 0;

            if ( 'video' !== $mediaType && ! $imageSrcset && $imageSrc ) {
                $imageSrcset = $imageSrc . ( $mediaWidth ? ' ' . $mediaWidth . 'w' : '' );
            }
        ?>

            <?php if($media): ?>

                <?php if($mediaType == 'video'): ?>
                    <video data-src="<?php echo esc_url( $mediaUrl ); ?>" preload="none" loading="lazy"<?php if ( $mediaWidth && $mediaHeight ) : ?> width="<?php echo esc_attr( $mediaWidth ); ?>" height="<?php echo esc_attr( $mediaHeight ); ?>"<?php endif; ?> loop muted playsinline webkit-playsinline></video>
                <?php else: ?>
                    <img data-src="<?php echo esc_url( $imageSrc ); ?>" data-srcset="<?php echo esc_attr( $imageSrcset ); ?>" sizes="40vw" alt="<?php echo esc_attr( $media['alt'] ?? '' ); ?>" loading="lazy" decoding="async" width="<?php echo esc_attr( $mediaWidth ); ?>" height="<?php echo esc_attr( $mediaHeight ); ?>">
                <?php endif; ?>

            <?php endif; ?>

        <?php endwhile; ?>
    </div>
    <div class="preview-text"></div>
<?php endif; ?>
