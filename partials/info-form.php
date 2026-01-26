<section class="info-form-section" style="background-image: url(assets/images/background/bg-2.jpg);">
    <div class="signal-image-one" data-parallax='{"x": -30}'><img src="assets/images/resource/image-1.png" alt=""></div>
    <div class="signal-image-two" data-parallax='{"x": 30}'><img src="assets/images/resource/image-2.png" alt=""></div>
    <div class="auto-container">
        <div class="row align-items-center">
            <div class="col-lg-6">
                <div class="content-block">
                    <div class="sec-title light mb-30">
                        <div class="sub-title"><?php echo __("enroll_in_a_lesson"); ?></div>
                        <h2><?php echo __("get_appointment_with_qualified_instructors"); ?></h2>
                    </div>
                    <!-- <div class="text mb-30">Nunc quam arcu, pretium quis quam sed, laoreet efficitur aliquam lobortis sem consequat consequat imperdiet. Lorem ipsum dolor sit amet consectetur adipisicing elit sed do eiusmod tempor incididug ut labore et dolore magna aliqua veniam. </div> -->
                    <ul class="list">
                        <li><?php echo __("lessons_courses"); ?></li>
                        <li><?php echo __("special_weekend_classes"); ?></li>
                        <li><?php echo __("flexibility_reliability_patience_service"); ?></li>
                        <li><?php echo __("road_test_preparation"); ?></li>
                    </ul>
                </div>
            </div>
            <div class="col-lg-6">
                <div class="consult-form">
                    <h3><?php echo __("book_your_lessons"); ?></h3>
                    <!-- <div class="text">Nunc quam ar pretium quis lobortis consequat</div> -->
                    <form action="contact.php" class="">
                        <div class="row">
                            <div class="form-group col-md-6">
                                <input placeholder="<?php echo __("first_name"); ?>" type="text">
                            </div>
                            <div class="form-group col-md-6">
                                <input placeholder="<?php echo __("last_name"); ?>" type="text">
                            </div>
                            <div class="form-group col-md-6">
                                <input placeholder="<?php echo __("email"); ?>" type="email">
                            </div>
                            <div class="form-group col-md-6">
                                <input placeholder="<?php echo __("phone"); ?>" type="text">
                            </div>
                            <div class="form-group col-md-12">
                                <input placeholder="<?php echo __("course_youre_interested_in"); ?>" type="text">
                            </div>
                            <div class="form-group col-md-12">
                                <textarea name="massage" placeholder="<?php echo __("massage"); ?>"></textarea>
                            </div>
                            <div class="form-group col-md-12">
                                <button type="submit" class="theme-btn btn-style-one"><span><?php echo __("get_enrolled"); ?></span></button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</section>