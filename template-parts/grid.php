<?php
$args = array(
    'post_type'         => 'project',
    'posts_per_page'    => -1,
    'order'             => 'ASC',
	// 'orderby' => 'rand'
);
$projects = new WP_Query( $args ); ?>
<?php if ( $projects->have_posts() ) : ?>
<div class="grid-gallery grid-gallery--not-ready grid-gallery--text">
    <div class="grid-gallery__content-wrapper" >
        <div class="grid-gallery__scroll-content">
        <?php while ( $projects->have_posts() ) : $projects->the_post();
            $index = $projects->current_post + 1;
            $id = get_the_ID();
            $mediaType = get_field('preview_media') == 'video'? 'video' : 'img';
            $media = get_field('preview_image');
            $title = get_the_title();
            $video = get_field('project_video');
            $stacks = get_field('stacks');
            $time = get_field('time');
            $location = get_field('location');
            $jsonUrl = add_query_arg(
                array(
                    'acf_format' => 'standard',
                    '_fields'    => 'acf,content',
                ),
                rest_url( 'wp/v2/project/' . $id )
            );
            $color = sanitize_hex_color( get_field('color') ) ?: '#0000FF';
            $types = get_the_terms( $id, 'type' );
            $typeSlugs = array();
            if ( $types && ! is_wp_error( $types ) ) {
                foreach ( $types as $type ) {
                    $typeSlugs[] = $type->slug;
                }
            }
            if ( empty( $typeSlugs ) ) {
                $typeSlugs[] = 'uncategorised';
            }
            $typeAttr = '[' . implode(', ', $typeSlugs) . ']';

            // ACF Image fields include width/height directly; fall back to the
            // attachment metadata when needed.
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

            if ( $mediaId ) {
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

            if ( ! $imageSrcset && $imageSrc ) {
                $imageSrcset = $imageSrc . ( $mediaWidth ? ' ' . $mediaWidth . 'w' : '' );
            }
        ?>
            <div class="grid-gallery__item grid-gallery__item--text" style="--color:<?php echo esc_attr( $color ); ?>" data-type="<?php echo esc_attr($typeAttr); ?>">
                <a href="<?php echo esc_url( $jsonUrl ); ?>" class="grid-gallery__link" title="<?php echo esc_attr( $title ); ?>" data-index="<?php echo esc_attr( $index ); ?>" data-type="<?php echo esc_attr( $mediaType ); ?>" data-barba-prevent="self">
                    <h2 class="grid-gallery__item__title" data-i="<?php echo esc_attr( $index ); ?>.&nbsp"><?php echo esc_html( $title ); ?></h2>
                    <?php if($media): ?>
                        <div class="grid-gallery__media">
                            <img data-src="<?php echo esc_url( $imageSrc ); ?>" data-srcset="<?php echo esc_attr( $imageSrcset ); ?>" sizes="(max-width: 768px) 100vw, (orientation: portrait) 100vw, (max-width: 1555px) 350px, (min-width: 3112px) 700px, 22.5vw" alt="<?php echo esc_attr( $media['alt'] ?? '' ); ?>" loading="lazy" decoding="async" width="<?php echo esc_attr( $mediaWidth ); ?>" height="<?php echo esc_attr( $mediaHeight ); ?>" style="--w:<?php echo esc_attr( $mediaWidth ); ?>; --h:<?php echo esc_attr( $mediaHeight ); ?>;">
                        </div>
                    <?php endif; ?>
                </a>
                <p class="grid-gallery__item__stacks"><?php echo $stacks; ?></p>
                <span class="grid-gallery__item__year"><?php echo $time; ?></span>
                <span class="grid-gallery__item__geo"><?php echo $location; ?></span>
            </div>
            <?php endwhile; ?>
        </div>
    </div>
</div>
<?php endif; ?>
