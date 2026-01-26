<!-- Get user browser language -->
<?php require_once 'i18n.php'; ?>

<!-- Get others variables -->
<?php require_once 'variables/informations.php'; ?>

<!DOCTYPE html>
<html lang="<?php echo $currentLang; ?>">

<head>
    <meta charset="utf-8">
    <title><?php echo $name; ?></title>
    <!-- Stylesheets -->
    <link href="assets/css/bootstrap.css" rel="stylesheet">
    <link href="assets/css/style.css" rel="stylesheet">
    <!-- Responsive File -->
    <link href="assets/css/responsive.css" rel="stylesheet">
    <!-- Color File -->
    <link href="assets/css/color.css" rel="stylesheet">

    <link href="https://fonts.googleapis.com/css2?family=Barlow:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">

    <link rel="shortcut icon" href="assets/images/favicon.png" type="image/x-icon">
    <link rel="icon" href="assets/images/favicon.png" type="image/x-icon">

    <!-- Responsive -->
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0">
</head>

<body>
    <div class="page-wrapper">
        <!-- Preloader -->
        <div class="loader-wrap">
            <div class="preloader">
                <div class="preloader-close"><?php echo __("close_preloader"); ?></div>
            </div>
            <div class="layer layer-one"><span class="overlay"></span></div>
            <div class="layer layer-two"><span class="overlay"></span></div>
            <div class="layer layer-three"><span class="overlay"></span></div>
        </div>

        <!-- Main Header -->
        <?php include 'partials/header.php'; ?>
        <!-- End Main Header -->

        <!-- Banner Section -->
        <?php include 'partials/banner.php'; ?>
        <!-- End Banner Section -->

        <!-- Services section -->
        <?php include 'partials/services.php'; ?>
        <!-- End Services section -->

        <!-- About Section -->
        <?php include 'partials/about.php'; ?>
        <!-- End About Section -->

        <!-- Driving Courses section -->
        <?php include 'partials/courses.php'; ?>
        <!-- End Driving Courses section -->

        <!-- Feature banner section -->
        <?php include 'partials/feature-banner.php'; ?>
        <!-- End Feature banner section -->

        <!-- Driving info section -->
        <?php include 'partials/driving-info.php'; ?>
        <!-- End Driving info section -->

        <!-- Funfacts Section -->
        <?php include 'partials/funfacts.php'; ?>
        <!-- End Funfacts Section -->

        <!-- Info form section -->
        <?php include 'partials/info-form.php'; ?>
        <!-- End Info form section -->

        <!-- Working Process section -->
        <?php include 'partials/working-process.php'; ?>
        <!-- End Working Process section -->

        <!-- Testimonials section -->
        <?php include 'partials/testimonials.php'; ?>
        <!-- End Testimonials section -->

        <footer class="main-footer" style="background-image: url(assets/images/background/bg-1.jpg);">
            <div class="auto-container">
                <!--Widgets Section-->
                <div class="widgets-section">
                    <div class="row clearfix">

                        <!--Column-->
                        <div class="column col-lg-3 col-md-6">
                            <div class="widget about-widget">
                                <div class="logo"><a href="index.html"><img src="assets/images/logo-2.png" alt=""></a></div>
                                <div class="text">Integer lobortis sem consequat imperd
                                    In nulla viverra ut lorem ut dapibus con
                                    etur diam. Nun biendum diet condime
                                    sed ipsum duis temor lacinia.</div>
                                <ul class="social-links">
                                    <li><a href="#"><i class="fab fa-twitter"></i></a></li>
                                    <li><a href="#"><i class="fab fa-facebook-f"></i></a></li>
                                    <li><a href="#"><i class="fab fa-linkedin-in"></i></a></li>
                                    <li><a href="#"><i class="fab fa-google-plus-g"></i></a></li>
                                    <li><a href="#"><i class="fab fa-pinterest-p"></i></a></li>
                                </ul>
                            </div>
                        </div>

                        <!--Column-->
                        <div class="column col-lg-3 col-md-6">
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
                        </div>

                        <!--Column-->
                        <div class="column col-lg-3 col-md-6">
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
                        </div>

                        <!--Column-->
                        <div class="column col-lg-3 col-md-6">
                            <div class="widget contact-widget">
                                <h3 class="widget-title">Contact Us</h3>
                                <div class="widget-content">
                                    <ul class="contact-info">
                                        <li>
                                            <div class="icon"><span class="fas fa-flag"></span></div>
                                            <div class="text">72 Main Drive, Calibry, <br> Florida 20304</div>
                                        </li>
                                        <li>
                                            <div class="icon"><span class="fas fa-phone-volume"></span></div>
                                            <div class="text">
                                                Helpline 24/7 <br>
                                                <a href="tel:+1(700)3330088">+1 (700) 333 0088</a>
                                            </div>
                                        </li>
                                        <li>
                                            <div class="icon"><span class="fas fa-clock"></span></div>
                                            <div class="text">
                                                Mon to Friday <br> 9:00 am to 7:00 pm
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
                            <div class="text">(c) 2021 DRIVEGA - Driving School. All rights reserved.</div>
                        </div>
                        <div class="footer-menu">
                            <ul>
                                <li><a href="#">Sitemap </a></li>
                                <li><a href="#">Terms & Conditions</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    </div>
    <!--End pagewrapper-->

    <!--Scroll to top-->
    <div class="scroll-to-top scroll-to-target" data-target="html"><span class="flaticon-right-arrow-4"></span></div>

    <script src="assets/js/jquery.js"></script>
    <script src="assets/js/popper.min.js"></script>
    <script src="assets/js/bootstrap.min.js"></script>
    <script src="assets/js/bootstrap-select.min.js"></script>
    <script src="assets/js/jquery.fancybox.js"></script>
    <script src="assets/js/isotope.js"></script>
    <script src="assets/js/owl.js"></script>
    <script src="assets/js/appear.js"></script>
    <script src="assets/js/wow.js"></script>
    <script src="assets/js/lazyload.js"></script>
    <script src="assets/js/scrollbar.js"></script>
    <script src="assets/js/TweenMax.min.js"></script>
    <script src="assets/js/swiper.min.js"></script>
    <script src="assets/js/jquery.polyglot.language.switcher.js"></script>
    <script src="assets/js/jquery.ajaxchimp.min.js"></script>
    <script src="assets/js/parallax-scroll.js"></script>

    <script src="assets/js/script.js"></script>


</body>

</html>
