var init = {
    wow: function(){
		$('.wow-delay').each(function(){
			var delay = 0;

			$('.wow',this).each(function(){
				delay += 0.1;

				if(delay > 1) delay = 0;

				$(this).attr('data-wow-delay',delay + 's');
			})
		});


		new WOW().init();
	},
	ready: function(){
		var timer = setTimeout(go, 5000),
			ready = false;

		function go(){
			if(ready) return;

			ready = true;

			clearTimeout(timer);

			$('body').addClass('loaded-end');

			init.wow();
		}

		window.addEventListener('load',go);
	}
}

/*closestchild*/
 
        ;(function($){
          $.fn.closestChild = function(selector) {
            var $children, $results;
            
            $children = this.children();
            
            if ($children.length === 0)
              return $();
          
            $results = $children.filter(selector);
            
            if ($results.length > 0)
              return $results;
            else
              return $children.closestChild(selector);
          };
        })(window.jQuery);

/* /. closestchild*/


$(function(){
        init.ready();
        let top_show = 280, speed = 500, $backButton = $('#up');
    	$(window).scroll(function () { 
    		if ($(this).scrollTop() > top_show) {
    			$backButton.addClass('active');
    		}
    		else {
    			$backButton.removeClass('active');
    		}
    	});
    	$backButton.click(function () { 
    		scrollto(0, speed);
    	});

        // scrollto
    	window.scrollto = function(destination, speed) {
    		if (typeof speed == 'undefined') {
    			speed = 800;
    		}
    		jQuery("html:not(:animated),body:not(:animated)").animate({scrollTop: destination-60}, speed);
    	};
    	$("a.scrollto").click(function () {
    		var elementClick = $(this).attr("href")
    		var destination = $(elementClick).offset().top;
    		scrollto(destination);
    		return false;
    	});
    	// end scrollto 

        // fancybox
        $('.fancybox').fancybox({
            padding: 0,
            helpers: {
            overlay: {
                    locked: false
                }
            },
            lang : 'ru',
            i18n : {
                'ru' : {
                    CLOSE : 'Закрыть',
                    NEXT: "Далее",
                    PREV: "Назад",
                    ERROR: "Запрошенные данные не могут быть загружены. <br/> Повторите попытку позже.",
                    PLAY_START: "Начать слайд-шоу",
                    PLAY_STOP: "Завершить слайд-шоу",
                    FULL_SCREEN: "На весь экран",
                    THUMBS: "Миниатюры",
                    DOWNLOAD: "Скачать",
                    SHARE: "Поделиться",
                    ZOOM: "Увеличить"
                }
            },
            closeExisting: true
        });
        
        $('.fancyboxModal').fancybox({
            autoResize:true,            
            padding: 0,
            fitToView : false, 
            maxWidth: '100%',
            scrolling : "no",
            touch: false,
            autoFocus: false,
            lang : 'ru',
            i18n : {
                'ru' : {
                    CLOSE : 'Закрыть',
                    NEXT: "Далее",
                    PREV: "Назад",
                }
            },
            closeExisting: true
        });
    
        $('.fancyboxvideo').fancybox({
            backFocus : false,
            padding: 0,
            width: '1300px',
            height: '',
            maxWidth: '100%',
            maxHeight: '100%',
            helpers: {
            overlay: {
                    locked: false
                }
            },
            lang : 'ru',
            i18n : {
                'ru' : {
                    CLOSE : 'Закрыть',
                    NEXT: "Далее",
                    PREV: "Назад",
                }
            }
        });
        // end fancybox
        
        

        // slick-carousel
        $('.top-slider').slick({
            lazyLoad: 'ondemand',
            infinite: true,
            slidesToShow: 1,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 6000,
            speed: 1000,
            fade: true,
            arrows: true,
            prevArrow: '<span href="#" class="slick-prev"></span>',
            nextArrow: '<span href="#" class="slick-next"></span>',
            dots: false,
            responsive: [
                {
                  breakpoint: 1330,
                  settings: {
                    arrows: false,
                  }
                },
                {
                  breakpoint: 992,
                  settings: {
                    arrows: false,
                  }
                }
              ]       
        });
        
        
        $('.brands-carousel').slick({
            lazyLoad: 'ondemand',
            infinite: true,
            slidesToShow: 4,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 4000,
            speed: 500,
            arrows: false,
            dots: false,
            swipeToSlide: true,
            responsive: [
                {
                  breakpoint: 1229,
                  settings: {
                    slidesToShow: 3
                  }
                },
                {
                  breakpoint: 991,
                  settings: {
                    slidesToShow: 2
                  }
                },
                {
                  breakpoint: 767,
                  settings: {
                    slidesToShow: 1
                  }
                }
              ]       
        });
        
        $('.screens-reviews-carousel').slick({
            lazyLoad: 'ondemand',
            infinite: true,
            slidesToShow: 4,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 4000,
            speed: 500,
            arrows: true,
            prevArrow: '<span href="#" class="slick-prev"></span>',
            nextArrow: '<span href="#" class="slick-next"></span>',
            dots: false,
            swipeToSlide: true,
            responsive: [
                {
                  breakpoint: 991,
                  settings: {
                    slidesToShow: 3
                  }
                },
                {
                  breakpoint: 767,
                  settings: {
                    slidesToShow: 2
                  }
                }
              ]       
        });

        //slick-carousels end

        
        // validation
        $('.rf').each(function(){
            var item = $(this),
            btn = item.find('.btn');
            
            function checkInput(){
                item.find('select.required').each(function(){
                    if($(this).val() == '0'){
                        $(this).parents('.form-group').addClass('rferr');
                        $(this).parents('.form-group').find('.rferr-message').show();
                    } else {
                        $(this).parents('.form-group').removeClass('rferr');
                    }
                });                
                
                item.find('input[type=text].required').each(function(){
                    if($(this).val() !== ''){
                        $(this).removeClass('rferr');
                    } else {
                        $(this).addClass('rferr');
                        $(this).parent('.form-group').find('.rferr-message').show();
                    }
                });

                item.find('input[type=tel].required').each(function(){
                    if($(this).val() !== ''){
                        $(this).removeClass('rferr');
                    } else {
                        $(this).addClass('rferr');
                        $(this).parent('.form-group').find('.rferr-message').show();
                    }
                });
                
                item.find('textarea.required').each(function(){
                    if($(this).val() !== ''){
                        $(this).removeClass('rferr');
                    } else {
                        $(this).addClass('rferr');
                        $(this).parent('.form-group').find('.rferr-message').show();
                    }
                });
                
                item.find('input[type=email]').each(function(){
                    var regexp = /^([a-z0-9_-]+\.)*[a-z0-9_-]+@[a-z0-9_-]+(\.[a-z0-9_-]+)*\.[a-z]{2,6}$/i;
                    var $this = $(this);
                    if($this.hasClass('required')){
                        if (regexp.test($this.val())) {
                            $this.removeClass('rferr');
                        } else {
                            $this.addClass('rferr');
                            $(this).parent('.form-group').find('.rferr-message').show();
                        }
                    } else{
                        if($this.val() !== ''){
                            if (regexp.test($this.val())) {
                                $this.removeClass('rferr');
                            }else {
                                $this.addClass('rferr');
                                $(this).parent('.form-group').find('.rferr-message').show();
                            }
                        } else{
                            $this.removeClass('rferr');
                        }
                    }                    
                });                
                
                item.find('input[type=checkbox].required').each(function(){
                    if($(this).is(':checked')){
                        $(this).removeClass('rferr');
                    } else {
                        $(this).addClass('rferr');
                        $(this).parent('.form-group').find('.rferr-message').show();
                    }
                });
            }

            btn.click(function(){
                checkInput();
                var sizeEmpty = item.find('.rferr:visible').length;
                if(sizeEmpty > 0){
                    return false;
                } else {                    
                    item.submit();
                    $.fancybox.close();
                }
            });
        });
        
        $('select').change(function(){
            if($(this).val() === ''){     
                $(this).parents('.form-group').removeClass('selected');
            } else {
                $(this).parents('.form-group').addClass('selected');
                $(this).parents('.form-group').removeClass('rferr');
            }
        });
        // end validation 
        
        
        
        // проверка на Internet Explorer 6-11
        var isIE = /*@cc_on!@*/false || !!document.documentMode;
            
        
        if(isIE){
            $('body').addClass('ie');
        }
        // end

        
        $('.mob-menu-btn').click(function(){
            if($(this).hasClass('active')){
                $('.mobile-menu').slideUp(200);
                $(this).removeClass('active')
            }else{
                $('.mobile-menu').slideDown(200);
                $(this).addClass('active')
            }
        });
        
        $('.mobile-menu ul > li').has('ul').addClass('down');
        
        
        $('.mobile-menu .down .dropdown-button').click(function(){
            $(this).toggleClass('active');
            $(this).siblings('ul:visible').slideUp(200);
            $(this).siblings('ul:hidden').slideDown(200);
        });
        
        


        // mobMenuHeight begin
            
            var windHeight;
            
            function mobMenuHeight(){
                windHeight = $( window ).height();
                $('.mobile-menu > ul').height(windHeight - $('.top-bar').height());
            }
            mobMenuHeight();
            
            
            window.addEventListener("resize", function() {
            	mobMenuHeight();
            }, false);
        
        
            window.addEventListener("orientationchange", function() {
                mobMenuHeight();
            }, false);

        
        // mobMenuHeight end
        
        
        
        var panel=$('.top-bar'),pos=panel.offset().top;
        
        $(window).scroll(function(){
            if($(this).scrollTop() > pos && !panel.hasClass('fixed')){
                panel.addClass('fixed');
            }else if($(this).scrollTop() < pos && panel.hasClass('fixed')){         
                panel.removeClass('fixed');  
            }
        });


        window.addEventListener("resize", function() {
            panel.removeClass('fixed'); 
        	panel=$('.top-bar'),pos=panel.offset().top;
        
            $(window).scroll(function(){
                if($(this).scrollTop() > pos && !panel.hasClass('fixed')){
                    panel.addClass('fixed');
                }else if($(this).scrollTop() < pos && panel.hasClass('fixed')){         
                    panel.removeClass('fixed');  
                }
            });
        }, false);
    
    
        window.addEventListener("orientationchange", function() {
            panel.removeClass('fixed'); 
            panel=$('.top-bar'),pos=panel.offset().top;
        
            $(window).scroll(function(){
                if($(this).scrollTop() > pos && !panel.hasClass('fixed')){
                    panel.addClass('fixed');
                }else if($(this).scrollTop() < pos && panel.hasClass('fixed')){         
                    panel.removeClass('fixed');  
                }
            });
        }, false);
        
        
        
        // ASIDE MENU
        
        
        $('.aside-menu li').has('ul').addClass('down');
        
        $('.aside-menu > ul li.down > ul').before('<span class="dropdown-button"></span>');
        
        
        $('.aside-menu .down .dropdown-button').each(function(){
            if($(this).siblings('ul').is(':visible')){
                $(this).addClass('active');
            }
        });
        
        
        
        $('.aside-menu .down .dropdown-button').click(function(){
            
            
            
            $(this).parent().toggleClass('open');
            if($(this).siblings('ul').is(':visible')){
                $(this).siblings('ul').slideUp();
                $(this).removeClass('active');
            }else{
                $(this).siblings('ul').slideDown();
                $(this).addClass('active');
            }
            
        });
        
        
        $('.aside-menu-title').click(function(){
            $('.aside-menu').toggleClass('active');
        });
        
        
        // ASIDE MENU END
        
        
        setInterval(function(){
    		$('.top-bar .button > span').addClass('blink_on');
    		setTimeout(function(){
    			$('.top-bar  .button > span').removeClass('blink_on')
    		}, 2500);
    	}, 6000);
    	
    	
    	// accordeon
        let $thisElement,
            $thisElementContent,
            $elements,
            $elementsContent;

        $('.accordeon .item-head').click(function() {
            $thisElement = $(this).parent();
            $thisElementContent = $thisElement.find('.item-body');
            $elements = $thisElement.siblings();
            $elementsContent = $elements.find('.item-body');

            $elements.removeClass('active');
            $elementsContent.slideUp();
            if (!$thisElement.hasClass('active')) {
                $thisElement.addClass('active');
                $thisElementContent.slideDown();
            } else {
                $thisElement.removeClass('active');
                $thisElementContent.slideUp();
            }

        });
        // end accordeon  
        
        

});// end ready