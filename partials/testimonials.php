<section class="testimonials-section">
    <div class="sec-bg" style="background-image: url(assets/images/background/bg-5.jpg);"></div>
    <div class="auto-container">
        <div class="top-content">
            <div class="sec-title text-center mb-30">
                <div class="sub-title"><?php echo __('what_our_clients_are_saying'); ?></div>
                <h2><?php echo __('customer_testimonials'); ?></h2>
            </div>
            <!-- <div class="text">Aute irure dolor reprehenderit cepteur sint ocaecat cupidatate <br> sed ipsum non proident int sunt indys culpa quis. </div> -->
        </div>
        <div class="row">
            <div class="theme_carousel owl-theme owl-carousel" data-options='{"loop": true, "center": false, "margin": 0, "autoheight":true, "lazyload":true, "nav": true, "dots": true, "autoplay": true, "autoplayTimeout": 6000, "smartSpeed": 1000, "responsive":{ "0" :{ "items": "1" }, "600" :{ "items" : "1" }, "768" :{ "items" : "1" } , "992":{ "items" : "1" }, "1200":{ "items" : "2" }}}'>
                <?php foreach ($testimonials as $testimonial) { ?>
                    <div class="col-lg-12 testimonial-block">
                        <div class="inner-box">
                            <div class="author-info">
                                <div class="thumb"><img src="<?php echo $testimonial['image']; ?>" alt=""></div>
                                <h4><?php echo $testimonial['name']; ?></h4>
                                <div class="location"><?php echo $testimonial['location']; ?></div>
                            </div>
                            <div class="content">
                                <div class="rating-info">
                                    <h5><?php echo $testimonial['title']; ?></h5>
                                    <div class="rating">
                                        <?php for ($i = 0; $i < $testimonial['rating']; $i++) { ?>
                                            <span class="fas fa-star"></span>
                                        <?php } ?>
                                    </div>
                                </div>
                                <div class="text"><?php echo $testimonial['description']; ?></div>
                            </div>
                        </div>
                    </div>
                <?php } ?>
            </div>
        </div>
        <!-- <div class="brand-logo">
            <div class="theme_carousel owl-theme owl-carousel" data-options='{"loop": true, "center": false, "margin": 0, "autoheight":true, "lazyload":true, "nav": true, "dots": true, "autoplay": true, "autoplayTimeout": 6000, "smartSpeed": 1000, "responsive":{ "0" :{ "items": "1" }, "600" :{ "items" : "1" }, "768" :{ "items" : "3" } , "992":{ "items" : "3" }, "1200":{ "items" : "4" }}}'>
                <div class="single-logo"><img src="assets/images/resource/client-logo-1.jpg" alt=""></div>
                <div class="single-logo"><img src="assets/images/resource/client-logo-2.jpg" alt=""></div>
                <div class="single-logo"><img src="assets/images/resource/client-logo-3.jpg" alt=""></div>
                <div class="single-logo"><img src="assets/images/resource/client-logo-4.jpg" alt=""></div>
            </div>
        </div> -->
    </div>
</section>
