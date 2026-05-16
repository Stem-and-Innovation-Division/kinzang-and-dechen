pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 2087;
pubcoder.page.title = pubcoder.page.title || "20";
pubcoder.page.number = pubcoder.page.number || 20;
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
var obj2237_onTap_activeActionGroupIndex = -1;
var obj2237_onTap_runningActionsCount = 0;
var obj2237_onTap_loopCount = 0;
var obj2128_onTap_activeActionGroupIndex = -1;
var obj2128_onTap_runningActionsCount = 0;
var obj2128_onTap_loopCount = 0;
var obj2125_onTap_activeActionGroupIndex = -1;
var obj2125_onTap_runningActionsCount = 0;
var obj2125_onTap_loopCount = 0;
var obj2116_onTap_activeActionGroupIndex = -1;
var obj2116_onTap_runningActionsCount = 0;
var obj2116_onTap_loopCount = 0;
var obj2109_onTap_activeActionGroupIndex = -1;
var obj2109_onTap_runningActionsCount = 0;
var obj2109_onTap_loopCount = 0;
var obj2106_onTap_activeActionGroupIndex = -1;
var obj2106_onTap_runningActionsCount = 0;
var obj2106_onTap_loopCount = 0;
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
		
obj2237_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2237_onTap_activeActionGroupIndex = -1;
		$("#obj2237").trigger("obj2237_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2237) {
				console.warn("de-queueing event obj2237." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2237").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2237_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2239();
function goToPage_2239() {
	window.obj2237_onTap_runningActionsCount = obj2237_onTap_runningActionsCount + 1;
	$("#anchor149")[0].click();
	window.obj2237_onTap_runningActionsCount = window.obj2237_onTap_runningActionsCount - 1;
if (window.obj2237_onTap_runningActionsCount < 0) {
	window.obj2237_onTap_runningActionsCount = 0;
} else if (window.obj2237_onTap_runningActionsCount == 0) {
	obj2237_onTap_actionGroup1();
}
}






















};
obj2237_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2237_onTap_activeActionGroupIndex = -1;
		$("#obj2237").trigger("obj2237_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2237) {
				console.warn("de-queueing event obj2237." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2237").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2237_onTap_activeActionGroupIndex = 1;
	























};
obj2128_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2128_onTap_activeActionGroupIndex = -1;
		$("#obj2128").trigger("obj2128_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2128) {
				console.warn("de-queueing event obj2128." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2128").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2128_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2130();
function goToPage_2130() {
	window.obj2128_onTap_runningActionsCount = obj2128_onTap_runningActionsCount + 1;
	$("#anchor150")[0].click();
	window.obj2128_onTap_runningActionsCount = window.obj2128_onTap_runningActionsCount - 1;
if (window.obj2128_onTap_runningActionsCount < 0) {
	window.obj2128_onTap_runningActionsCount = 0;
} else if (window.obj2128_onTap_runningActionsCount == 0) {
	obj2128_onTap_actionGroup1();
}
}






















};
obj2128_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2128_onTap_activeActionGroupIndex = -1;
		$("#obj2128").trigger("obj2128_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2128) {
				console.warn("de-queueing event obj2128." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2128").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2128_onTap_activeActionGroupIndex = 1;
	























};
obj2125_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2125_onTap_activeActionGroupIndex = -1;
		$("#obj2125").trigger("obj2125_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2125) {
				console.warn("de-queueing event obj2125." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2125").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2125_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2127();
function goToPage_2127() {
	window.obj2125_onTap_runningActionsCount = obj2125_onTap_runningActionsCount + 1;
	$("#anchor151")[0].click();
	window.obj2125_onTap_runningActionsCount = window.obj2125_onTap_runningActionsCount - 1;
if (window.obj2125_onTap_runningActionsCount < 0) {
	window.obj2125_onTap_runningActionsCount = 0;
} else if (window.obj2125_onTap_runningActionsCount == 0) {
	obj2125_onTap_actionGroup1();
}
}






















};
obj2125_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2125_onTap_activeActionGroupIndex = -1;
		$("#obj2125").trigger("obj2125_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2125) {
				console.warn("de-queueing event obj2125." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2125").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2125_onTap_activeActionGroupIndex = 1;
	























};
obj2116_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2116_onTap_activeActionGroupIndex = -1;
		$("#obj2116").trigger("obj2116_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2116) {
				console.warn("de-queueing event obj2116." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2116").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2116_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj3301
(function(){
	window.obj2116_onTap_runningActionsCount = obj2116_onTap_runningActionsCount + 1;

	var selector = "#obj3301";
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
					window.obj2116_onTap_runningActionsCount = window.obj2116_onTap_runningActionsCount - 1;
if (window.obj2116_onTap_runningActionsCount < 0) {
	window.obj2116_onTap_runningActionsCount = 0;
} else if (window.obj2116_onTap_runningActionsCount == 0) {
	obj2116_onTap_actionGroup1();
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
				window.obj2116_onTap_runningActionsCount = window.obj2116_onTap_runningActionsCount - 1;
if (window.obj2116_onTap_runningActionsCount < 0) {
	window.obj2116_onTap_runningActionsCount = 0;
} else if (window.obj2116_onTap_runningActionsCount == 0) {
	obj2116_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj2116_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2116_onTap_activeActionGroupIndex = -1;
		$("#obj2116").trigger("obj2116_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2116) {
				console.warn("de-queueing event obj2116." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2116").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2116_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj3301 
playMovie_2119();
function playMovie_2119() {
	window.obj2116_onTap_runningActionsCount = obj2116_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3301")[0];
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
		    window.obj2116_onTap_runningActionsCount = window.obj2116_onTap_runningActionsCount - 1;
if (window.obj2116_onTap_runningActionsCount < 0) {
	window.obj2116_onTap_runningActionsCount = 0;
} else if (window.obj2116_onTap_runningActionsCount == 0) {
	obj2116_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj2116_onTap_runningActionsCount = window.obj2116_onTap_runningActionsCount - 1;
if (window.obj2116_onTap_runningActionsCount < 0) {
	window.obj2116_onTap_runningActionsCount = 0;
} else if (window.obj2116_onTap_runningActionsCount == 0) {
	obj2116_onTap_actionGroup2();
}
	}
}



















};
obj2116_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2116_onTap_activeActionGroupIndex = -1;
		$("#obj2116").trigger("obj2116_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2116) {
				console.warn("de-queueing event obj2116." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2116").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2116_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj2116 
hide_2120();
function hide_2120() {
	var selector = "#obj2116";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2116_onTap_runningActionsCount = obj2116_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2116_onTap_runningActionsCount = window.obj2116_onTap_runningActionsCount - 1;
if (window.obj2116_onTap_runningActionsCount < 0) {
	window.obj2116_onTap_runningActionsCount = 0;
} else if (window.obj2116_onTap_runningActionsCount == 0) {
	obj2116_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2120(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2116_onTap_runningActionsCount = window.obj2116_onTap_runningActionsCount - 1;
if (window.obj2116_onTap_runningActionsCount < 0) {
	window.obj2116_onTap_runningActionsCount = 0;
} else if (window.obj2116_onTap_runningActionsCount == 0) {
	obj2116_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj2116_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2116_onTap_activeActionGroupIndex = -1;
		$("#obj2116").trigger("obj2116_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2116) {
				console.warn("de-queueing event obj2116." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2116").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2116_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj2109
(function(){
	window.obj2116_onTap_runningActionsCount = obj2116_onTap_runningActionsCount + 1;

	var selector = "#obj2109";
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
					window.obj2116_onTap_runningActionsCount = window.obj2116_onTap_runningActionsCount - 1;
if (window.obj2116_onTap_runningActionsCount < 0) {
	window.obj2116_onTap_runningActionsCount = 0;
} else if (window.obj2116_onTap_runningActionsCount == 0) {
	obj2116_onTap_actionGroup4();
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
				window.obj2116_onTap_runningActionsCount = window.obj2116_onTap_runningActionsCount - 1;
if (window.obj2116_onTap_runningActionsCount < 0) {
	window.obj2116_onTap_runningActionsCount = 0;
} else if (window.obj2116_onTap_runningActionsCount == 0) {
	obj2116_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj2116_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2116_onTap_activeActionGroupIndex = -1;
		$("#obj2116").trigger("obj2116_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2116) {
				console.warn("de-queueing event obj2116." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2116").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2116_onTap_activeActionGroupIndex = 4;
	























};
obj2109_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2109_onTap_activeActionGroupIndex = -1;
		$("#obj2109").trigger("obj2109_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2109) {
				console.warn("de-queueing event obj2109." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2109").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2109_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3301 
hide_2112();
function hide_2112() {
	var selector = "#obj3301";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2109_onTap_runningActionsCount = obj2109_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2109_onTap_runningActionsCount = window.obj2109_onTap_runningActionsCount - 1;
if (window.obj2109_onTap_runningActionsCount < 0) {
	window.obj2109_onTap_runningActionsCount = 0;
} else if (window.obj2109_onTap_runningActionsCount == 0) {
	obj2109_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2112(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2109_onTap_runningActionsCount = window.obj2109_onTap_runningActionsCount - 1;
if (window.obj2109_onTap_runningActionsCount < 0) {
	window.obj2109_onTap_runningActionsCount = 0;
} else if (window.obj2109_onTap_runningActionsCount == 0) {
	obj2109_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj2109 
hide_2113();
function hide_2113() {
	var selector = "#obj2109";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2109_onTap_runningActionsCount = obj2109_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2109_onTap_runningActionsCount = window.obj2109_onTap_runningActionsCount - 1;
if (window.obj2109_onTap_runningActionsCount < 0) {
	window.obj2109_onTap_runningActionsCount = 0;
} else if (window.obj2109_onTap_runningActionsCount == 0) {
	obj2109_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2113(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2109_onTap_runningActionsCount = window.obj2109_onTap_runningActionsCount - 1;
if (window.obj2109_onTap_runningActionsCount < 0) {
	window.obj2109_onTap_runningActionsCount = 0;
} else if (window.obj2109_onTap_runningActionsCount == 0) {
	obj2109_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj2116
(function(){
	window.obj2109_onTap_runningActionsCount = obj2109_onTap_runningActionsCount + 1;

	var selector = "#obj2116";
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
					window.obj2109_onTap_runningActionsCount = window.obj2109_onTap_runningActionsCount - 1;
if (window.obj2109_onTap_runningActionsCount < 0) {
	window.obj2109_onTap_runningActionsCount = 0;
} else if (window.obj2109_onTap_runningActionsCount == 0) {
	obj2109_onTap_actionGroup1();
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
				window.obj2109_onTap_runningActionsCount = window.obj2109_onTap_runningActionsCount - 1;
if (window.obj2109_onTap_runningActionsCount < 0) {
	window.obj2109_onTap_runningActionsCount = 0;
} else if (window.obj2109_onTap_runningActionsCount == 0) {
	obj2109_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj3301 
stopMovie_2111();
function stopMovie_2111() {
	window.obj2109_onTap_runningActionsCount = obj2109_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3301")[0];
	myVideo.pause();
	window.obj2109_onTap_runningActionsCount = window.obj2109_onTap_runningActionsCount - 1;
if (window.obj2109_onTap_runningActionsCount < 0) {
	window.obj2109_onTap_runningActionsCount = 0;
} else if (window.obj2109_onTap_runningActionsCount == 0) {
	obj2109_onTap_actionGroup1();
}
}


















};
obj2109_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2109_onTap_activeActionGroupIndex = -1;
		$("#obj2109").trigger("obj2109_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2109) {
				console.warn("de-queueing event obj2109." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2109").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2109_onTap_activeActionGroupIndex = 1;
	























};
obj2106_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2106_onTap_activeActionGroupIndex = -1;
		$("#obj2106").trigger("obj2106_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2106) {
				console.warn("de-queueing event obj2106." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2106").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2106_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2108();
function goToPage_2108() {
	window.obj2106_onTap_runningActionsCount = obj2106_onTap_runningActionsCount + 1;
	$("#anchor152")[0].click();
	window.obj2106_onTap_runningActionsCount = window.obj2106_onTap_runningActionsCount - 1;
if (window.obj2106_onTap_runningActionsCount < 0) {
	window.obj2106_onTap_runningActionsCount = 0;
} else if (window.obj2106_onTap_runningActionsCount == 0) {
	obj2106_onTap_actionGroup1();
}
}






















};
obj2106_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2106_onTap_activeActionGroupIndex = -1;
		$("#obj2106").trigger("obj2106_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2106) {
				console.warn("de-queueing event obj2106." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2106").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2106_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

































/*
 *
 *   obj2237: Event Touch Down
 *
 */
$("#obj2237").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2237_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2237_onTap is still running");
	return;
}
var obj2237_onTap_runningActionsCount = 0;
var obj2237_onTap_loopCount = 0;
obj2237_onTap_actionGroup0();
});




















/*
 *
 *   obj2128: Event Touch Down
 *
 */
$("#obj2128").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2128_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2128_onTap is still running");
	return;
}
var obj2128_onTap_runningActionsCount = 0;
var obj2128_onTap_loopCount = 0;
obj2128_onTap_actionGroup0();
});










/*
 *
 *   obj2125: Event Touch Down
 *
 */
$("#obj2125").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2125_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2125_onTap is still running");
	return;
}
var obj2125_onTap_runningActionsCount = 0;
var obj2125_onTap_loopCount = 0;
obj2125_onTap_actionGroup0();
});










/*
 *
 *   obj2116: Event Touch Down
 *
 */
$("#obj2116").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2116_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2116_onTap is still running");
	return;
}
var obj2116_onTap_runningActionsCount = 0;
var obj2116_onTap_loopCount = 0;
obj2116_onTap_actionGroup0();
});










/*
 *
 *   obj2109: Event Touch Down
 *
 */
$("#obj2109").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2109_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2109_onTap is still running");
	return;
}
var obj2109_onTap_runningActionsCount = 0;
var obj2109_onTap_loopCount = 0;
obj2109_onTap_actionGroup0();
});




















/*
 *
 *   obj2106: Event Touch Down
 *
 */
$("#obj2106").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2106_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2106_onTap is still running");
	return;
}
var obj2106_onTap_runningActionsCount = 0;
var obj2106_onTap_loopCount = 0;
obj2106_onTap_actionGroup0();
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
	
$("#obj2136").trigger('SCEventShow');
$("#obj2131").trigger('SCEventShow');
$("#obj2237").trigger('SCEventShow');
$("#obj2104").trigger('SCEventShow');
$("#obj2128").trigger('SCEventShow');
$("#obj2125").trigger('SCEventShow');
$("#obj2116").trigger('SCEventShow');
$("#obj2122").trigger('SCEventShow');
$("#obj2106").trigger('SCEventShow');
	
});