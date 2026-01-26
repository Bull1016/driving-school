<footer class="main-footer" style="background-image: url(assets/images/background/bg-1.jpg);">
    <div class="auto-container">
        <!--Widgets Section-->
        <div class="widgets-section">
            <div class="row clearfix">

                <!--Column-->
                <div class="column col-lg-6 col-md-6">
                    <div class="widget about-widget">
                        <div class="logo"><a href="/"><img src="<?php echo $logoLink; ?>" alt=""></a></div>
                        <div class="text"><?php echo $description; ?></div>
                        <ul class="social-links">
                            <?php include "./partials/social.php"; ?>
                        </ul>
                    </div>
                </div>

                <!--Column-->
                <!-- <div class="column col-lg-3 col-md-6">
                    <div class="widget newsletter-widget">
                        <h3 class="widget-title">Newsletter Signup</h3>
                        <div class="widget-content">
                            <div class="text">Enter your email address to get latest <br> updates and offers from us.</div>
                            <div class="newsletter-form">
                                <form class="ajax-sub-form" method="post">
                                    <div class="form-group">
                                        <input type="email" placeholder="Email Address..." id="subscription-email">
                                        <button type="submit" class="theme-btn"><i class="flaticon-long-right-arrow"></i><span></span></button>
                                        <label class="subscription-label" for="subscription-email"></label>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div> -->

                <!--Column-->
                <!-- <div class="column col-lg-3 col-md-6">
                    <div class="widget links-widget">
                        <h3 class="widget-title">Our Courses</h3>
                        <div class="widget-content">
                            <ul>
                                <li><a href="#">Learn To Drive Slowly</a></li>
                                <li><a href="#">Courses For Adults</a></li>
                                <li><a href="#">Lessons For Teens</a></li>
                                <li><a href="#">Highway Driving Course</a></li>
                                <li><a href="#">For International Drivers</a></li>
                                <li><a href="#">Automatic Car Lessons</a></li>
                            </ul>
                        </div>
                    </div>
                </div> -->

                <!--Column-->
                <div class="column col-lg-6 col-md-6">
                    <div class="widget contact-widget">
                        <h3 class="widget-title"><?php echo __('contact_us'); ?></h3>
                        <div class="widget-content">
                            <ul class="contact-info">
                                <li>
                                    <div class="icon"><span class="fas fa-flag"></span></div>
                                    <div class="text"><?php echo $location; ?></div>
                                </li>
                                <li>
                                    <div class="icon"><span class="fas fa-phone-volume"></span></div>
                                    <div class="text">
                                        <?php echo __('helpline_24_7'); ?> <br>
                                        <a href="tel:<?php echo $phoneNumber; ?>"><?php echo $phoneNumber; ?></a>
                                    </div>
                                </li>
                                <li>
                                    <div class="icon"><span class="fas fa-clock"></span></div>
                                    <div class="text">
                                        <?php echo $availableAt; ?>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </div>
    <!-- Footer Bottom -->
    <div class="footer-bottom">
        <div class="auto-container">
            <div class="wrapper-box">
                <div class="copyright">
                    <div class="text">(c) <?php echo date('Y'); ?> <?php echo $name; ?>. <?php echo __('all_rights_reserved'); ?></div>
                </div>
                <div class="footer-menu">
                    <ul>
                        <li><a href="#"><?php echo __('sitemap'); ?> </a></li>
                        <li><a href="#"><?php echo __('terms_and_conditions'); ?></a></li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</footer>
