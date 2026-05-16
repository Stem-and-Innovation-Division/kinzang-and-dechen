pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 1991;
pubcoder.page.title = pubcoder.page.title || "22";
pubcoder.page.number = pubcoder.page.number || 22;
pubcoder.page.alias = pubcoder.page.alias || "";

var ua = navigator.userAgent.toLowerCase();
var touchDownEvent;
var touchUpEvent;
var isMobile;
var aigX = 0, aigY = 0;
var askAudioPermission = false;

/*
 * 
 * Init Action Lists
 *
 * 
 */
var obj2243_onTap_activeActionGroupIndex = -1;
var obj2243_onTap_runningActionsCount = 0;
var obj2243_onTap_loopCount = 0;
var obj2032_onTap_activeActionGroupIndex = -1;
var obj2032_onTap_runningActionsCount = 0;
var obj2032_onTap_loopCount = 0;
var obj2029_onTap_activeActionGroupIndex = -1;
var obj2029_onTap_runningActionsCount = 0;
var obj2029_onTap_loopCount = 0;
var obj2020_onTap_activeActionGroupIndex = -1;
var obj2020_onTap_runningActionsCount = 0;
var obj2020_onTap_loopCount = 0;
var obj2013_onTap_activeActionGroupIndex = -1;
var obj2013_onTap_runningActionsCount = 0;
var obj2013_onTap_loopCount = 0;
var obj2010_onTap_activeActionGroupIndex = -1;
var obj2010_onTap_runningActionsCount = 0;
var obj2010_onTap_loopCount = 0;
/*
 * 
 * Init SCCounter
 *
 * 
 */
 
 $(window).on(PubCoder.Events.PageLoad, function(){
	window.eventObj = {};
	/*
	 * 
	 * Init SCAnimation
	 * 
	 * 
	 */
	
	/*
	 *
	 *   Init Shake
	 *
	 */
	window.addEventListener('shake', function () {
		
	}, false);
	
	/*
	 *
	 *   Init Masked Images
	 *
	 */
	 
 	/*
	 * 
	 * Init SCPhotogallery
	 * 
	 * 
	 */
	
 	/*
	 * 
	 * Init SCQuizMulti
	 * 
	 * 
	 */
	
 	/*
	 * 
	 * Init SCDrawer
	 * 
	 * 
	 */
	
    
 	/*
	 * 
	 * Init SCWPanZoom
	 * 
	 * 
	 */
	
    
 	/*
	 * 
	 * Init SCWMemoryGame
	 * 
	 * 
	 */
	
	/*
	 * 
	 * Init SCCrosswords
	 * 
	 * 
	 */
	
	/*
	 * 
	 * Init SCFillInTheGaps
	 * 
	 * 
	 */
	
	/*
	 * 
	 * Init SCTrueFalse
	 * 
	 * 
	 */
	
	
	/*
	 *
	 * Init SCMatchWordWithPicture
	 *
	 *
	 */
	
	/*
	 *
	 * Init SCEditableText
	 *
	 *
	 */
	

	if(! navigator.userAgent.match(/PubCoderHelper/i)) {
		/*
		 *
	 	 *   Action Groups
	 	 *
	 	 */
		
obj2243_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2243_onTap_activeActionGroupIndex = -1;
		$("#obj2243").trigger("obj2243_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2243) {
				console.warn("de-queueing event obj2243." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2243").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2243_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2245();
function goToPage_2245() {
	window.obj2243_onTap_runningActionsCount = obj2243_onTap_runningActionsCount + 1;
	$("#anchor163")[0].click();
	window.obj2243_onTap_runningActionsCount = window.obj2243_onTap_runningActionsCount - 1;
if (window.obj2243_onTap_runningActionsCount < 0) {
	window.obj2243_onTap_runningActionsCount = 0;
} else if (window.obj2243_onTap_runningActionsCount == 0) {
	obj2243_onTap_actionGroup1();
}
}






















};
obj2243_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2243_onTap_activeActionGroupIndex = -1;
		$("#obj2243").trigger("obj2243_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2243) {
				console.warn("de-queueing event obj2243." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2243").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2243_onTap_activeActionGroupIndex = 1;
	























};
obj2032_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2032_onTap_activeActionGroupIndex = -1;
		$("#obj2032").trigger("obj2032_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2032) {
				console.warn("de-queueing event obj2032." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2032").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2032_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2034();
function goToPage_2034() {
	window.obj2032_onTap_runningActionsCount = obj2032_onTap_runningActionsCount + 1;
	$("#anchor164")[0].click();
	window.obj2032_onTap_runningActionsCount = window.obj2032_onTap_runningActionsCount - 1;
if (window.obj2032_onTap_runningActionsCount < 0) {
	window.obj2032_onTap_runningActionsCount = 0;
} else if (window.obj2032_onTap_runningActionsCount == 0) {
	obj2032_onTap_actionGroup1();
}
}






















};
obj2032_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2032_onTap_activeActionGroupIndex = -1;
		$("#obj2032").trigger("obj2032_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2032) {
				console.warn("de-queueing event obj2032." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2032").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2032_onTap_activeActionGroupIndex = 1;
	























};
obj2029_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2029_onTap_activeActionGroupIndex = -1;
		$("#obj2029").trigger("obj2029_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2029) {
				console.warn("de-queueing event obj2029." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2029").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2029_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2031();
function goToPage_2031() {
	window.obj2029_onTap_runningActionsCount = obj2029_onTap_runningActionsCount + 1;
	$("#anchor165")[0].click();
	window.obj2029_onTap_runningActionsCount = window.obj2029_onTap_runningActionsCount - 1;
if (window.obj2029_onTap_runningActionsCount < 0) {
	window.obj2029_onTap_runningActionsCount = 0;
} else if (window.obj2029_onTap_runningActionsCount == 0) {
	obj2029_onTap_actionGroup1();
}
}






















};
obj2029_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2029_onTap_activeActionGroupIndex = -1;
		$("#obj2029").trigger("obj2029_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2029) {
				console.warn("de-queueing event obj2029." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2029").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2029_onTap_activeActionGroupIndex = 1;
	























};
obj2020_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2020_onTap_activeActionGroupIndex = -1;
		$("#obj2020").trigger("obj2020_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2020) {
				console.warn("de-queueing event obj2020." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2020").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2020_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj3307
(function(){
	window.obj2020_onTap_runningActionsCount = obj2020_onTap_runningActionsCount + 1;

	var selector = "#obj3307";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj2020_onTap_runningActionsCount = window.obj2020_onTap_runningActionsCount - 1;
if (window.obj2020_onTap_runningActionsCount < 0) {
	window.obj2020_onTap_runningActionsCount = 0;
} else if (window.obj2020_onTap_runningActionsCount == 0) {
	obj2020_onTap_actionGroup1();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj2020_onTap_runningActionsCount = window.obj2020_onTap_runningActionsCount - 1;
if (window.obj2020_onTap_runningActionsCount < 0) {
	window.obj2020_onTap_runningActionsCount = 0;
} else if (window.obj2020_onTap_runningActionsCount == 0) {
	obj2020_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj2020_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2020_onTap_activeActionGroupIndex = -1;
		$("#obj2020").trigger("obj2020_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2020) {
				console.warn("de-queueing event obj2020." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2020").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2020_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj3307 
playMovie_2023();
function playMovie_2023() {
	window.obj2020_onTap_runningActionsCount = obj2020_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3307")[0];
	var playFromBeginning = true;
	var waitForCompletion = false;
	var doFullscreen = false;
	if (playFromBeginning) myVideo.currentTime = 0;
	myVideo.play();
	try {
		if (doFullscreen) {
			function scheduleFullscreen(msec, tries) {
				if (typeof(tries) === "undefined") {
					tries = 1;
				} else if (tries > 5) return;
				var fn;
				if (myVideo.requestFullscreen) {
					console.warn("requestFullscreen;");
					fn = myVideo.requestFullscreen;
				} else if (myVideo.mozRequestFullScreen) {
					console.warn("mozRequestFullScreen;");
					fn = myVideo.mozRequestFullScreen;
				} else if (myVideo.webkitRequestFullscreen) {
					console.warn("webkitRequestFullscreen;");
					fn = myVideo.webkitRequestFullscreen;
				} else if (myVideo.msRequestFullscreen) {
					console.warn("msRequestFullscreen;");
					fn = myVideo.msRequestFullscreen;
				} else if (myVideo.webkitEnterFullscreen) {
					console.warn("webkitEnterFullscreen");
					fn = myVideo.webkitEnterFullscreen
				} else {
					console.warn("no fullscreen support");
					return;
				}
				if (fn == myVideo.webkitEnterFullscreen) {
					try {
						fn.call(myVideo);
					} catch (error) {
						scheduleFullscreen(1000, tries++);
					}
				} else {
					fn.call(myVideo).catch(function (err) { scheduleFullscreen(1000, tries++); });
				}
			}
			scheduleFullscreen(0);
		}
	} catch (error) {
		// do nothing, just don't go fullscreen
	}
	if (waitForCompletion) {
		var actionEnded = function() {
			this.removeEventListener('pause',arguments.callee,false);
			this.removeEventListener('ended',arguments.callee,false);
		    window.obj2020_onTap_runningActionsCount = window.obj2020_onTap_runningActionsCount - 1;
if (window.obj2020_onTap_runningActionsCount < 0) {
	window.obj2020_onTap_runningActionsCount = 0;
} else if (window.obj2020_onTap_runningActionsCount == 0) {
	obj2020_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj2020_onTap_runningActionsCount = window.obj2020_onTap_runningActionsCount - 1;
if (window.obj2020_onTap_runningActionsCount < 0) {
	window.obj2020_onTap_runningActionsCount = 0;
} else if (window.obj2020_onTap_runningActionsCount == 0) {
	obj2020_onTap_actionGroup2();
}
	}
}



















};
obj2020_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2020_onTap_activeActionGroupIndex = -1;
		$("#obj2020").trigger("obj2020_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2020) {
				console.warn("de-queueing event obj2020." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2020").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2020_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj2020 
hide_2024();
function hide_2024() {
	var selector = "#obj2020";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2020_onTap_runningActionsCount = obj2020_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2020_onTap_runningActionsCount = window.obj2020_onTap_runningActionsCount - 1;
if (window.obj2020_onTap_runningActionsCount < 0) {
	window.obj2020_onTap_runningActionsCount = 0;
} else if (window.obj2020_onTap_runningActionsCount == 0) {
	obj2020_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2024(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2020_onTap_runningActionsCount = window.obj2020_onTap_runningActionsCount - 1;
if (window.obj2020_onTap_runningActionsCount < 0) {
	window.obj2020_onTap_runningActionsCount = 0;
} else if (window.obj2020_onTap_runningActionsCount == 0) {
	obj2020_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj2020_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2020_onTap_activeActionGroupIndex = -1;
		$("#obj2020").trigger("obj2020_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2020) {
				console.warn("de-queueing event obj2020." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2020").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2020_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj2013
(function(){
	window.obj2020_onTap_runningActionsCount = obj2020_onTap_runningActionsCount + 1;

	var selector = "#obj2013";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj2020_onTap_runningActionsCount = window.obj2020_onTap_runningActionsCount - 1;
if (window.obj2020_onTap_runningActionsCount < 0) {
	window.obj2020_onTap_runningActionsCount = 0;
} else if (window.obj2020_onTap_runningActionsCount == 0) {
	obj2020_onTap_actionGroup4();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj2020_onTap_runningActionsCount = window.obj2020_onTap_runningActionsCount - 1;
if (window.obj2020_onTap_runningActionsCount < 0) {
	window.obj2020_onTap_runningActionsCount = 0;
} else if (window.obj2020_onTap_runningActionsCount == 0) {
	obj2020_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj2020_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2020_onTap_activeActionGroupIndex = -1;
		$("#obj2020").trigger("obj2020_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2020) {
				console.warn("de-queueing event obj2020." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2020").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2020_onTap_activeActionGroupIndex = 4;
	























};
obj2013_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2013_onTap_activeActionGroupIndex = -1;
		$("#obj2013").trigger("obj2013_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2013) {
				console.warn("de-queueing event obj2013." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2013").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2013_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3307 
hide_2016();
function hide_2016() {
	var selector = "#obj3307";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2013_onTap_runningActionsCount = obj2013_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2013_onTap_runningActionsCount = window.obj2013_onTap_runningActionsCount - 1;
if (window.obj2013_onTap_runningActionsCount < 0) {
	window.obj2013_onTap_runningActionsCount = 0;
} else if (window.obj2013_onTap_runningActionsCount == 0) {
	obj2013_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2016(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2013_onTap_runningActionsCount = window.obj2013_onTap_runningActionsCount - 1;
if (window.obj2013_onTap_runningActionsCount < 0) {
	window.obj2013_onTap_runningActionsCount = 0;
} else if (window.obj2013_onTap_runningActionsCount == 0) {
	obj2013_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj2013 
hide_2017();
function hide_2017() {
	var selector = "#obj2013";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2013_onTap_runningActionsCount = obj2013_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2013_onTap_runningActionsCount = window.obj2013_onTap_runningActionsCount - 1;
if (window.obj2013_onTap_runningActionsCount < 0) {
	window.obj2013_onTap_runningActionsCount = 0;
} else if (window.obj2013_onTap_runningActionsCount == 0) {
	obj2013_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2017(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2013_onTap_runningActionsCount = window.obj2013_onTap_runningActionsCount - 1;
if (window.obj2013_onTap_runningActionsCount < 0) {
	window.obj2013_onTap_runningActionsCount = 0;
} else if (window.obj2013_onTap_runningActionsCount == 0) {
	obj2013_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj2020
(function(){
	window.obj2013_onTap_runningActionsCount = obj2013_onTap_runningActionsCount + 1;

	var selector = "#obj2020";
	if ($(selector).hasClass("SCImage")) {
		var lastIndex = $(selector).length-1;
		$(selector).each(function (index, element) {
			if ($(element).hasClass("SCImage")) {
				try {
					const img = $("img", element)[0];
					img.decode()
						.then(function() { showObject(element, index == lastIndex); })
						.catch(function(encodingError) {
							console.error(encodingError);
							showObject(element, index == lastIndex);
						});
				} catch (err) {
					showObject(element, index == lastIndex);
				}
			} else {
				showObject(element, index == lastIndex);
			}
		});
	} else {
		showObject(selector, true);
	}
	
	function showObject(element, isLast) {
		$(element).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
		var animationType = "";
		var animationDurationMs = 1000;
		var animationIterationCount = "1";
	
		if ($(element).css("display") == "block" || animationType == "" || animationDurationMs == 0) {
			setTimeout(function() {
				$(element).css("display", "block");
				if (isLast) {
					window.obj2013_onTap_runningActionsCount = window.obj2013_onTap_runningActionsCount - 1;
if (window.obj2013_onTap_runningActionsCount < 0) {
	window.obj2013_onTap_runningActionsCount = 0;
} else if (window.obj2013_onTap_runningActionsCount == 0) {
	obj2013_onTap_actionGroup1();
}
				}
				$(element).trigger('SCEventShow');
			}, 1);
			return;
		};
	
		$(element).css("animation-duration", animationDurationMs + "ms");
		$(element).css("animation-iteration-count", animationIterationCount);
	
		setTimeout(function() {
			$(element).css("display", "block");
			$(element).removeClass("animated " + animationType);
			if (isLast) {
				window.obj2013_onTap_runningActionsCount = window.obj2013_onTap_runningActionsCount - 1;
if (window.obj2013_onTap_runningActionsCount < 0) {
	window.obj2013_onTap_runningActionsCount = 0;
} else if (window.obj2013_onTap_runningActionsCount == 0) {
	obj2013_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj3307 
stopMovie_2015();
function stopMovie_2015() {
	window.obj2013_onTap_runningActionsCount = obj2013_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3307")[0];
	myVideo.pause();
	window.obj2013_onTap_runningActionsCount = window.obj2013_onTap_runningActionsCount - 1;
if (window.obj2013_onTap_runningActionsCount < 0) {
	window.obj2013_onTap_runningActionsCount = 0;
} else if (window.obj2013_onTap_runningActionsCount == 0) {
	obj2013_onTap_actionGroup1();
}
}


















};
obj2013_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2013_onTap_activeActionGroupIndex = -1;
		$("#obj2013").trigger("obj2013_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2013) {
				console.warn("de-queueing event obj2013." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2013").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2013_onTap_activeActionGroupIndex = 1;
	























};
obj2010_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2010_onTap_activeActionGroupIndex = -1;
		$("#obj2010").trigger("obj2010_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2010) {
				console.warn("de-queueing event obj2010." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2010").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2010_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2012();
function goToPage_2012() {
	window.obj2010_onTap_runningActionsCount = obj2010_onTap_runningActionsCount + 1;
	$("#anchor166")[0].click();
	window.obj2010_onTap_runningActionsCount = window.obj2010_onTap_runningActionsCount - 1;
if (window.obj2010_onTap_runningActionsCount < 0) {
	window.obj2010_onTap_runningActionsCount = 0;
} else if (window.obj2010_onTap_runningActionsCount == 0) {
	obj2010_onTap_actionGroup1();
}
}






















};
obj2010_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2010_onTap_activeActionGroupIndex = -1;
		$("#obj2010").trigger("obj2010_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2010) {
				console.warn("de-queueing event obj2010." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2010").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2010_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

































/*
 *
 *   obj2243: Event Touch Down
 *
 */
$("#obj2243").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2243_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2243_onTap is still running");
	return;
}
var obj2243_onTap_runningActionsCount = 0;
var obj2243_onTap_loopCount = 0;
obj2243_onTap_actionGroup0();
});




















/*
 *
 *   obj2032: Event Touch Down
 *
 */
$("#obj2032").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2032_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2032_onTap is still running");
	return;
}
var obj2032_onTap_runningActionsCount = 0;
var obj2032_onTap_loopCount = 0;
obj2032_onTap_actionGroup0();
});










/*
 *
 *   obj2029: Event Touch Down
 *
 */
$("#obj2029").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2029_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2029_onTap is still running");
	return;
}
var obj2029_onTap_runningActionsCount = 0;
var obj2029_onTap_loopCount = 0;
obj2029_onTap_actionGroup0();
});










/*
 *
 *   obj2020: Event Touch Down
 *
 */
$("#obj2020").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2020_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2020_onTap is still running");
	return;
}
var obj2020_onTap_runningActionsCount = 0;
var obj2020_onTap_loopCount = 0;
obj2020_onTap_actionGroup0();
});










/*
 *
 *   obj2013: Event Touch Down
 *
 */
$("#obj2013").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2013_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2013_onTap is still running");
	return;
}
var obj2013_onTap_runningActionsCount = 0;
var obj2013_onTap_loopCount = 0;
obj2013_onTap_actionGroup0();
});




















/*
 *
 *   obj2010: Event Touch Down
 *
 */
$("#obj2010").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2010_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2010_onTap is still running");
	return;
}
var obj2010_onTap_runningActionsCount = 0;
var obj2010_onTap_loopCount = 0;
obj2010_onTap_actionGroup0();
});







		
		
		/*
		 *
	 	 *  Page is ready to be played
	 	 *
	 	 */
		XPUB.ready();
	 }
});
$(window).on(pubcoder.events.pagePlay, function() {
	$(window).trigger(pubcoder.events.pageReady);
	if (pubcoder.isInteractionObserverSupported) {
		var ob = new IntersectionObserver(function(entries) {
			$(entries).each(function (index, entry) {
				if (entry.isIntersecting) {
					$(entry.target).trigger(pubcoder.events.appear);
				} else {
					$(entry.target).trigger(pubcoder.events.disappear);
				}
			});
		}, {
			root: null,
			rootMargin: "0px",
			threshold: 0
		});
		$(".SCView").each(function (i, el) {
			ob.observe(el);
		});	
	}
	
$("#obj2142").trigger('SCEventShow');
$("#obj2035").trigger('SCEventShow');
$("#obj2243").trigger('SCEventShow');
$("#obj2008").trigger('SCEventShow');
$("#obj2032").trigger('SCEventShow');
$("#obj2029").trigger('SCEventShow');
$("#obj2020").trigger('SCEventShow');
$("#obj2026").trigger('SCEventShow');
$("#obj2010").trigger('SCEventShow');
	
});