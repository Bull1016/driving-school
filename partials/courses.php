<section class="driving-courses-section">
    <div class="sec-bg" style="background-image: url(assets/images/background/bg-2.jpg);"></div>
    <div class="auto-container">
        <div class="top-content row m-0 justify-content-between align-items-center">
            <div class="sec-title light">
                <div class="sub-title"><?php echo __("our_courses"); ?></div>
                <h2><?php echo __("our_educational_driving_courses"); ?></h2>
            </div>
            <div class="text"><?php echo __("our_courses_text"); ?></div>
        </div>
        <!--Project Tabs-->
        <div class="project-tab">
            <div class="tab-btns-box">
                <!--Tabs Header-->
                <div class="tabs-header">
                    <ul class="project-tab-btns clearfix">
                        <!-- <li class="p-tab-btn active-btn" data-tab="#p-tab-1"><?php echo __("driving_lessons_for_teens"); ?></li> -->
                        <!-- <li class="p-tab-btn" data-tab="#p-tab-2"><?php echo __("driving_lessons_for_adults"); ?></li> -->
                        <!-- <li class="p-tab-btn" data-tab="#p-tab-3"><?php echo __("driving_lessons_for_seniors"); ?></li> -->
                    </ul>
                </div>
            </div>
            <div class="outer-box">
                <!--Tabs Content-->
                <div class="p-tabs-content">
                    <!--Project Tab / Active Tab-->
                    <div class="p-tab active-tab" id="p-tab-1">
                        <div class="row theme_carousel owl-theme owl-carousel" data-options='{"loop": true, "margin": 0, "autoheight":true, "lazyload":true, "nav": true, "dots": true, "autoplay": true, "autoplayTimeout": 6000, "smartSpeed": 1000, "responsive":{ "0" :{ "items": "1" }, "600" :{ "items" : "1" }, "768" :{ "items" : "2" } , "992":{ "items" : "3" }, "1200":{ "items" : "3" }}}'>
                            <?php foreach ($courses as $course) { ?>
                                <div class="col-lg-12 course-block">
                                    <div class="inner-box">
                                        <div class="image"><img src="<?php echo $course['image']; ?>" alt=""></div>
                                        <div class="lower-content">
                                            <h4><a href="<?php echo $course['link']; ?>"><?php echo $course['title']; ?></a></h4>
                                            <div class="text"><?php echo $course['description']; ?></div>
                                            <div class="course-info">
                                                <div class="instructor">
                                                    <div class="thumb"><img src="<?php echo $course['instructorImage']; ?>" alt=""></div>
                                                    <h5><?php echo $course['instructor']; ?></h5>
                                                    <div class="designation"><?php echo __("instructor"); ?></div>
                                                </div>
                                                <div class="price">
                                                    <div class="thumb"><img src="<?php echo $course['priceImage']; ?>" alt=""></div>
                                                    <h5><?php echo $course['price']; ?></h5>
                                                </div>
                                            </div>
                                            <!-- <div class="link-btn"><a href="automatic-car-pack.html" class="theme-btn btn-style-one style-three"><span>View Course Details</span></a></div> -->
                                        </div>
                                    </div>
                                </div>
                            <?php } ?>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </div>
</section>