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

        <!-- Footer -->
        <?php include 'partials/footer.php'; ?>
        <!-- End Footer -->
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
