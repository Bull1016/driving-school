<header class="main-header header-style-one">
    <!-- Header Top -->
    <div class="header-top">
        <div class="auto-container">
            <div class="inner-container">
                <div class="left-column">
                    <ul class="contact-info">
                        <li><a href="<?php echo $locationLinkOnMaps; ?>" target="_blank"><i class="pe-7s-paper-plane"></i><?php echo $location; ?></a></li>
                        <li><a href="mailto:<?php echo $email; ?>"><i class="pe-7s-mail-open"></i><?php echo $email; ?></a></li>
                        <li><a href="tel:<?php echo $phoneNumber; ?>"><i class="pe-7s-call"></i><?php echo $phoneNumber; ?></a></li>
                        <li><i class="pe-7s-clock"></i><?php echo $availableAt; ?></li>
                    </ul>
                </div>
                <div class="right-column">
                    <ul class="social-icon">
                        <?php include "./partials/social.php"; ?>
                    </ul>
                </div>
            </div>
        </div>
    </div>

    <!-- Header Upper -->
    <div class="header-upper">
        <div class="auto-container">
            <div class="inner-container">
                <!--Logo-->
                <div class="logo-box">
                    <div class="logo"><a href="/"><img src="<?php echo $logoLink; ?>" alt="<?php echo $name; ?>"></a></div>
                </div>
                <div class="right-column">
                    <!--Nav Box-->
                    <div class="nav-outer">
                        <!--Mobile Navigation Toggler-->
                        <div class="mobile-nav-toggler"><img src="assets/images/icons/icon-bar.png" alt="<?php echo $name; ?>"></div>
                    </div>
                    <div class="navbar-right">
                        <div class="contact-info">
                            <div class="icon"><span class="fas fa-phone-volume"></span></div>
                            <div class="content">
                                <h5><?php echo __("learn_to_drive_call_us"); ?></h5>
                                <h4><a href="tel:<?php echo $phoneNumber; ?>"><?php echo $phoneNumber; ?></a></h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!--End Header Upper-->

    <!-- Sticky Header  -->
    <div class="sticky-header">
        <div class="header-upper">
            <div class="auto-container">
                <div class="inner-container">
                    <!--Logo-->
                    <div class="logo-box">
                        <div class="logo"><a href="/"><img src="<?php echo $logoLink; ?>" alt="<?php echo $name; ?>"></a></div>
                    </div>
                    <div class="right-column">
                        <!--Nav Box-->
                        <div class="nav-outer">
                            <!--Mobile Navigation Toggler-->
                            <div class="mobile-nav-toggler"><img src="assets/images/icons/icon-bar.png" alt="<?php echo $name; ?>"></div>

                            <!-- Main Menu -->
                            <nav class="main-menu navbar-expand-md navbar-light">
                            </nav>
                        </div>
                        <div class="navbar-right">
                            <div class="contact-info">
                                <div class="icon"><span class="fas fa-phone-volume"></span></div>
                                <div class="content">
                                    <h5><?php echo __("learn_to_drive_call_us"); ?></h5>
                                    <h4><a href="tel:<?php echo $phoneNumber; ?>"><?php echo $phoneNumber; ?></a></h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div><!-- End Sticky Menu -->

    <!-- Mobile Menu  -->
    <div class="mobile-menu">
        <div class="menu-backdrop"></div>
        <div class="close-btn"><span class="icon flaticon-remove"></span></div>

        <nav class="menu-box">
            <div class="nav-logo"><a href="/"><img src="<?php echo $logoLink; ?>" alt="<?php echo $name; ?>"></a></div>
            <div class="menu-outer"><!--Here Menu Will Come Automatically Via Javascript / Same Menu as in Header--></div>
            <!--Social Links-->
            <div class="social-links">
                <ul class="clearfix">
                    <?php include "./partials/social.php"; ?>
                </ul>
            </div>
        </nav>
    </div><!-- End Mobile Menu -->

    <div class="nav-overlay">
        <div class="cursor"></div>
        <div class="cursor-follower"></div>
    </div>
</header>
