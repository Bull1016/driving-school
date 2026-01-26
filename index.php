<?php require_once 'i18n.php'; ?>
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
    <!--[if lt IE 9]><script src="https://cdnjs.cloudflare.com/ajax/libs/html5shiv/3.7.3/html5shiv.js"></script><![endif]-->
    <!--[if lt IE 9]><script src="js/respond.js"></script><![endif]-->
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
        <section class="feature-banner-section">
            <div class="auto-container">
                <div class="outer-box" style="background-image: url(assets/images/background/bg-3.jpg);">
                    <h2>Drivega Helps Clients To Pass Test <br> Earn a License On The First Try</h2>
                    <h3>Get your <a href="#">FREE Lesson</a> before a road test! </h3>
                </div>
            </div>
        </section>

        <!-- Driving info section -->
        <section class="driving-info-section">
            <div class="traffic-cone" data-parallax='{"y": 30}'><img src="assets/images/resource/image-8.jpg" alt=""></div>
            <div class="auto-container">
                <div class="row">
                    <div class="col-lg-6">
                        <div class="image-block">
                            <div class="image" data-parallax='{"x": 50}'><img src="assets/images/resource/image-7.jpg" alt=""></div>
                        </div>
                    </div>
                    <div class="col-lg-6">
                        <div class="content-block">
                            <div class="sec-title mb-20">
                                <div class="sub-title">countless benefits of drivega</div>
                                <h2>Modern Technologies <br> For Much Easier Driving</h2>
                            </div>
                            <div class="text mb-30">Nunc quam arcu, pretium quis quam sed, laoreet efficitur aliquam volutpat. lobortis sem consequat consequat imperdiet. In nulla sed viverraut loremut tetur diam nunc bibendum sed imperdiets. </div>
                            <div class="icon-box">
                                <div class="icon"><img src="assets/images/icons/icon-7.png" alt=""></div>
                                <div class="content">
                                    <h4>Learn from Experienced Teachers</h4>
                                    <div class="text">Kaoreet efficitur leo. Aliquam volutpa lobortis sem consequat consequat imperdiet. In nulla sed viverraut loremut.</div>
                                </div>
                            </div>
                            <div class="icon-box">
                                <div class="icon"><img src="assets/images/icons/icon-8.png" alt=""></div>
                                <div class="content">
                                    <h4>Covering All Aspects of Safe Driving</h4>
                                    <div class="text">Kaoreet efficitur leo. Aliquam volutpa lobortis sem consequat consequat imperdiet. In nulla sed viverraut loremut.</div>
                                </div>
                            </div>
                            <div class="link-btn"><a href="highway-drive.html" class="theme-btn btn-style-one style-three"><span>Join Our Driving Course </span></a></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Funfacts Section -->
        <section class="funfacts-section">
            <div class="auto-container">
                <div class="row">
                    <!--Column-->
                    <div class="column counter-column col-lg-4 col-md-6">
                        <div class="inner wow fadeInLeft" data-wow-delay="0ms" data-wow-duration="1500ms">
                            <div class="icon-outer">
                                <div class="icon"><img src="assets/images/icons/icon-9.png" alt=""></div>
                                <div class="hover-icon"><img src="assets/images/icons/icon-9.png" alt=""></div>
                            </div>
                            <div class="content">
                                <div class="count-outer count-box">
                                    <span class="count-text" data-speed="3000" data-stop="98">0</span><span>%</span>
                                </div>
                                <div class="text">Our Driving Test <br> Passing Rate</div>
                            </div>
                        </div>
                    </div>
                    <!--Column-->
                    <div class="column counter-column col-lg-4 col-md-6">
                        <div class="inner wow fadeInLeft" data-wow-delay="0ms" data-wow-duration="1500ms">
                            <div class="icon-outer">
                                <div class="icon"><img src="assets/images/icons/icon-10.png" alt=""></div>
                                <div class="hover-icon"><img src="assets/images/icons/icon-10.png" alt=""></div>
                            </div>
                            <div class="content">
                                <div class="count-outer count-box">
                                    <span class="count-text" data-speed="3000" data-stop="450">0</span><span>+</span>
                                </div>
                                <div class="text">Happy Customers <br> Nationwide</div>
                            </div>
                        </div>
                    </div>
                    <!--Column-->
                    <div class="column counter-column col-lg-4 col-md-6">
                        <div class="inner wow fadeInLeft" data-wow-delay="0ms" data-wow-duration="1500ms">
                            <div class="icon-outer">
                                <div class="icon"><img src="assets/images/icons/icon-11.png" alt=""></div>
                                <div class="hover-icon"><img src="assets/images/icons/icon-11.png" alt=""></div>
                            </div>
                            <div class="content">
                                <div class="count-outer count-box">
                                    <span class="count-text" data-speed="3000" data-stop="6">0</span><span>Yrs</span>
                                </div>
                                <div class="text">Our Instructor’s <br> Teaching Experience</div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>

        <!-- Info form section -->
        <section class="info-form-section" style="background-image: url(assets/images/background/bg-2.jpg);">
            <div class="signal-image-one" data-parallax='{"x": -30}'><img src="assets/images/resource/image-1.png" alt=""></div>
            <div class="signal-image-two" data-parallax='{"x": 30}'><img src="assets/images/resource/image-2.png" alt=""></div>
            <div class="auto-container">
                <div class="row align-items-center">
                    <div class="col-lg-6">
                        <div class="content-block">
                            <div class="sec-title light mb-30">
                                <div class="sub-title">enroll in your lessons today</div>
                                <h2>Get Appointment With <br> Qualified Instructors</h2>
                            </div>
                            <div class="text mb-30">Nunc quam arcu, pretium quis quam sed, laoreet efficitur aliquam lobortis sem consequat consequat imperdiet. Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididug ut labore et dolore magna aliqua veniam. </div>
                            <ul class="list">
                                <li>Driving school approved online booking</li>
                                <li>Lessons & courses 7 days a week</li>
                                <li>Special weekend classes for busy people</li>
                                <li>Flexibility, Reliability, Patience service</li>
                                <li>Road Test Preparation with 98% success</li>
                            </ul>
                        </div>
                    </div>
                    <div class="col-lg-6">
                        <div class="consult-form">
                            <h3>Book Your Lessons, Just Fill-In The Form</h3>
                            <div class="text">Nunc quam ar pretium quis lobortis consequat</div>
                            <form action="#" class="">
                                <div class="row">
                                    <div class="form-group col-md-6">
                                        <input placeholder="First Name" type="text">
                                    </div>
                                    <div class="form-group col-md-6">
                                        <input placeholder="Last Name" type="text">
                                    </div>
                                    <div class="form-group col-md-6">
                                        <input placeholder="Email" type="email">
                                    </div>
                                    <div class="form-group col-md-6">
                                        <input placeholder="Phone" type="text">
                                    </div>
                                    <div class="form-group col-md-12">
                                        <input placeholder="Course You’re Interested In" type="text">
                                    </div>
                                    <div class="form-group col-md-12">
                                        <textarea name="form_message" placeholder="Massage"></textarea>
                                    </div>
                                    <div class="form-group col-md-12">
                                        <button type="submit" class="theme-btn btn-style-one"><span>Get Enrolled</span></button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Working Process section -->
        <section class="working-process-section">
            <div class="background-icon"><img src="assets/images/icons/icon-12.png" alt=""></div>
            <div class="auto-container">
                <div class="top-content">
                    <div class="sec-title text-center mb-30">
                        <div class="sub-title">learning drive is easy with us</div>
                        <h2>How Drivega Works</h2>
                    </div>
                    <div class="text text-center">Aute irure dolor reprehenderit cepteur sint ocaecat cupidatate <br> sed ipsum non proident int sunt indys culpa quis. </div>
                </div>
                <div class="wrapper-box">
                    <div class="row">
                        <div class="col-lg-4 col-md-6 process-block">
                            <div class="inner-box">
                                <div class="count">01</div>
                                <div class="content">
                                    <div>
                                        <h4>Choose a Course <br> With Right Package</h4>
                                        <div class="text">Nunc quam ar pretium quis <br> lobortis sel consequat conse <br> tetur diam nuc bibend.</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-4 col-md-6 process-block active">
                            <div class="inner-box">
                                <div class="count">02</div>
                                <div class="content">
                                    <div>
                                        <h4>Start Your Course <br> With Our Instructors</h4>
                                        <div class="text">Nunc quam ar pretium quis <br> lobortis sel consequat conse <br> tetur diam nuc bibend.</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-4 col-md-6 process-block">
                            <div class="inner-box">
                                <div class="count">03</div>
                                <div class="content">
                                    <div>
                                        <h4>Pass Your Road <br> Test & Get License</h4>
                                        <div class="text">Nunc quam ar pretium quis <br> lobortis sel consequat conse <br> tetur diam nuc bibend.</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA section -->
        <section class="cta-section" style="background-image: url(assets/images/background/bg-4.jpg);">
            <div class="auto-container">
                <h5>How WE MAKE A DIFFERENCE</h5>
                <h2>We Give Best Guidence To Each Student, <br> That’s Why We Produce Confident & Safe Drivers </h2>
                <div class="link-box">
                    <a href="#" class="theme-btn btn-style-one"><span>Get Enrolled</span></a>
                    <a href="#" class="theme-btn btn-style-one style-two"><span>Learn More</span></a>
                </div>
            </div>
        </section>

        <!-- Testimonials section -->
        <section class="testimonials-section">
            <div class="sec-bg" style="background-image: url(assets/images/background/bg-5.jpg);"></div>
            <div class="auto-container">
                <div class="top-content">
                    <div class="sec-title text-center mb-30">
                        <div class="sub-title">What our clients are saying</div>
                        <h2>Customer Testimonials</h2>
                    </div>
                    <div class="text">Aute irure dolor reprehenderit cepteur sint ocaecat cupidatate <br> sed ipsum non proident int sunt indys culpa quis. </div>
                </div>
                <div class="row">
                    <div class="theme_carousel owl-theme owl-carousel" data-options='{"loop": true, "center": false, "margin": 0, "autoheight":true, "lazyload":true, "nav": true, "dots": true, "autoplay": true, "autoplayTimeout": 6000, "smartSpeed": 1000, "responsive":{ "0" :{ "items": "1" }, "600" :{ "items" : "1" }, "768" :{ "items" : "1" } , "992":{ "items" : "1" }, "1200":{ "items" : "2" }}}'>
                        <div class="col-lg-12 testimonial-block">
                            <div class="inner-box">
                                <div class="author-info">
                                    <div class="thumb"><img src="assets/images/resource/author-2.jpg" alt=""></div>
                                    <h4>James Thomas</h4>
                                    <div class="location">California, USA</div>
                                </div>
                                <div class="content">
                                    <div class="rating-info">
                                        <h5>Earned Driving License</h5>
                                        <div class="rating">
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                        </div>
                                    </div>
                                    <div class="text">Dolor sitam consectetur sed adipisicing <br> eiusmod tempor cididunt laboret dolors <br> magn aliquat enim sed minim veniam eu <br> nostrud lorem ipsum dolor.</div>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-12 testimonial-block">
                            <div class="inner-box">
                                <div class="author-info">
                                    <div class="thumb"><img src="assets/images/resource/author-3.jpg" alt=""></div>
                                    <h4>Tanya Benson</h4>
                                    <div class="location">California, USA</div>
                                </div>
                                <div class="content">
                                    <div class="rating-info">
                                        <h5>Earned Driving License</h5>
                                        <div class="rating">
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                        </div>
                                    </div>
                                    <div class="text">Dolor sitam consectetur sed adipisicing <br> eiusmod tempor cididunt laboret dolors <br> magn aliquat enim sed minim veniam eu <br> nostrud lorem ipsum dolor.</div>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-12 testimonial-block">
                            <div class="inner-box">
                                <div class="author-info">
                                    <div class="thumb"><img src="assets/images/resource/author-2.jpg" alt=""></div>
                                    <h4>James Thomas</h4>
                                    <div class="location">California, USA</div>
                                </div>
                                <div class="content">
                                    <div class="rating-info">
                                        <h5>Earned Driving License</h5>
                                        <div class="rating">
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                        </div>
                                    </div>
                                    <div class="text">Dolor sitam consectetur sed adipisicing <br> eiusmod tempor cididunt laboret dolors <br> magn aliquat enim sed minim veniam eu <br> nostrud lorem ipsum dolor.</div>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-12 testimonial-block">
                            <div class="inner-box">
                                <div class="author-info">
                                    <div class="thumb"><img src="assets/images/resource/author-3.jpg" alt=""></div>
                                    <h4>Tanya Benson</h4>
                                    <div class="location">California, USA</div>
                                </div>
                                <div class="content">
                                    <div class="rating-info">
                                        <h5>Earned Driving License</h5>
                                        <div class="rating">
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                        </div>
                                    </div>
                                    <div class="text">Dolor sitam consectetur sed adipisicing <br> eiusmod tempor cididunt laboret dolors <br> magn aliquat enim sed minim veniam eu <br> nostrud lorem ipsum dolor.</div>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-12 testimonial-block">
                            <div class="inner-box">
                                <div class="author-info">
                                    <div class="thumb"><img src="assets/images/resource/author-2.jpg" alt=""></div>
                                    <h4>James Thomas</h4>
                                    <div class="location">California, USA</div>
                                </div>
                                <div class="content">
                                    <div class="rating-info">
                                        <h5>Earned Driving License</h5>
                                        <div class="rating">
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                        </div>
                                    </div>
                                    <div class="text">Dolor sitam consectetur sed adipisicing <br> eiusmod tempor cididunt laboret dolors <br> magn aliquat enim sed minim veniam eu <br> nostrud lorem ipsum dolor.</div>
                                </div>
                            </div>
                        </div>
                        <div class="col-lg-12 testimonial-block">
                            <div class="inner-box">
                                <div class="author-info">
                                    <div class="thumb"><img src="assets/images/resource/author-3.jpg" alt=""></div>
                                    <h4>Tanya Benson</h4>
                                    <div class="location">California, USA</div>
                                </div>
                                <div class="content">
                                    <div class="rating-info">
                                        <h5>Earned Driving License</h5>
                                        <div class="rating">
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                            <span class="fas fa-star"></span>
                                        </div>
                                    </div>
                                    <div class="text">Dolor sitam consectetur sed adipisicing <br> eiusmod tempor cididunt laboret dolors <br> magn aliquat enim sed minim veniam eu <br> nostrud lorem ipsum dolor.</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="brand-logo">
                    <div class="theme_carousel owl-theme owl-carousel" data-options='{"loop": true, "center": false, "margin": 0, "autoheight":true, "lazyload":true, "nav": true, "dots": true, "autoplay": true, "autoplayTimeout": 6000, "smartSpeed": 1000, "responsive":{ "0" :{ "items": "1" }, "600" :{ "items" : "1" }, "768" :{ "items" : "3" } , "992":{ "items" : "3" }, "1200":{ "items" : "4" }}}'>
                        <div class="single-logo"><img src="assets/images/resource/client-logo-1.jpg" alt=""></div>
                        <div class="single-logo"><img src="assets/images/resource/client-logo-2.jpg" alt=""></div>
                        <div class="single-logo"><img src="assets/images/resource/client-logo-3.jpg" alt=""></div>
                        <div class="single-logo"><img src="assets/images/resource/client-logo-4.jpg" alt=""></div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Blog Section -->
        <section class="blog-section">
            <div class="auto-container">
                <div class="top-content row m-0 justify-content-between align-items-center">
                    <div class="sec-title">
                        <div class="sub-title">instructors help you succeed </div>
                        <h2>Drivega Driving School <br> - News & Updates</h2>
                    </div>
                    <div class="text">Our training courses help people of all ages to acquire <br> licensed the experience aute irure dolor incly reprehend <br> erit cepteur sint cat cupidatat non proident. </div>
                </div>
                <div class="row">
                    <div class="col-lg-4 news-block">
                        <div class="inner-box">
                            <div class="image"><img src="assets/images/resource/news-1.jpg" alt=""></div>
                            <div class="lower-content">
                                <div class="post-meta-info">
                                    <div class="category">Driving Course</div>
                                    <div class="date">Oct 17, 2020</div>
                                    <div class="comment"><i class="far fa-comments"></i>46</div>
                                </div>
                                <h4><a href="blog-details.html">Here's What to Expect for Your First In-Car Driving Lesson</a></h4>
                                <div class="link-btn"><a href="blog-details.html" class="theme-btn btn-style-one style-three"><span>Read Full Story</span></a></div>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-4 news-block">
                        <div class="inner-box">
                            <div class="image"><img src="assets/images/resource/news-2.jpg" alt=""></div>
                            <div class="lower-content">
                                <div class="post-meta-info">
                                    <div class="category">Driving Course</div>
                                    <div class="date">Oct 15, 2020</div>
                                    <div class="comment"><i class="far fa-comments"></i>21</div>
                                </div>
                                <h4><a href="blog-details.html">When You Start Learning To <br> Drive, It Can Be A Little Tuff </a></h4>
                                <div class="link-btn"><a href="blog-details.html" class="theme-btn btn-style-one style-three"><span>Read Full Story</span></a></div>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-4 news-block">
                        <div class="inner-box">
                            <div class="image"><img src="assets/images/resource/news-3.jpg" alt=""></div>
                            <div class="lower-content">
                                <div class="post-meta-info">
                                    <div class="category">Driving Course</div>
                                    <div class="date">Oct 12, 2020</div>
                                    <div class="comment"><i class="far fa-comments"></i>29</div>
                                </div>
                                <h4><a href="blog-details.html">Take Driving lessons with a private tutor</a></h4>
                                <div class="link-btn"><a href="blog-details.html" class="theme-btn btn-style-one style-three"><span>Read Full Story</span></a></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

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