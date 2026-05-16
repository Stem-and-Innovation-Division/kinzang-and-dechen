pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 1844;
pubcoder.page.title = pubcoder.page.title || "19";
pubcoder.page.number = pubcoder.page.number || 19;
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
var obj2234_onTap_activeActionGroupIndex = -1;
var obj2234_onTap_runningActionsCount = 0;
var obj2234_onTap_loopCount = 0;
var obj1885_onTap_activeActionGroupIndex = -1;
var obj1885_onTap_runningActionsCount = 0;
var obj1885_onTap_loopCount = 0;
var obj1882_onTap_activeActionGroupIndex = -1;
var obj1882_onTap_runningActionsCount = 0;
var obj1882_onTap_loopCount = 0;
var obj1873_onTap_activeActionGroupIndex = -1;
var obj1873_onTap_runningActionsCount = 0;
var obj1873_onTap_loopCount = 0;
var obj1866_onTap_activeActionGroupIndex = -1;
var obj1866_onTap_runningActionsCount = 0;
var obj1866_onTap_loopCount = 0;
var obj1863_onTap_activeActionGroupIndex = -1;
var obj1863_onTap_runningActionsCount = 0;
var obj1863_onTap_loopCount = 0;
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
		
obj2234_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2234_onTap_activeActionGroupIndex = -1;
		$("#obj2234").trigger("obj2234_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2234) {
				console.warn("de-queueing event obj2234." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2234").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2234_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2236();
function goToPage_2236() {
	window.obj2234_onTap_runningActionsCount = obj2234_onTap_runningActionsCount + 1;
	$("#anchor142")[0].click();
	window.obj2234_onTap_runningActionsCount = window.obj2234_onTap_runningActionsCount - 1;
if (window.obj2234_onTap_runningActionsCount < 0) {
	window.obj2234_onTap_runningActionsCount = 0;
} else if (window.obj2234_onTap_runningActionsCount == 0) {
	obj2234_onTap_actionGroup1();
}
}






















};
obj2234_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2234_onTap_activeActionGroupIndex = -1;
		$("#obj2234").trigger("obj2234_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2234) {
				console.warn("de-queueing event obj2234." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2234").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2234_onTap_activeActionGroupIndex = 1;
	























};
obj1885_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1885_onTap_activeActionGroupIndex = -1;
		$("#obj1885").trigger("obj1885_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1885) {
				console.warn("de-queueing event obj1885." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1885").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1885_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1887();
function goToPage_1887() {
	window.obj1885_onTap_runningActionsCount = obj1885_onTap_runningActionsCount + 1;
	$("#anchor143")[0].click();
	window.obj1885_onTap_runningActionsCount = window.obj1885_onTap_runningActionsCount - 1;
if (window.obj1885_onTap_runningActionsCount < 0) {
	window.obj1885_onTap_runningActionsCount = 0;
} else if (window.obj1885_onTap_runningActionsCount == 0) {
	obj1885_onTap_actionGroup1();
}
}






















};
obj1885_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1885_onTap_activeActionGroupIndex = -1;
		$("#obj1885").trigger("obj1885_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1885) {
				console.warn("de-queueing event obj1885." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1885").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1885_onTap_activeActionGroupIndex = 1;
	























};
obj1882_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1882_onTap_activeActionGroupIndex = -1;
		$("#obj1882").trigger("obj1882_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1882) {
				console.warn("de-queueing event obj1882." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1882").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1882_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1884();
function goToPage_1884() {
	window.obj1882_onTap_runningActionsCount = obj1882_onTap_runningActionsCount + 1;
	$("#anchor144")[0].click();
	window.obj1882_onTap_runningActionsCount = window.obj1882_onTap_runningActionsCount - 1;
if (window.obj1882_onTap_runningActionsCount < 0) {
	window.obj1882_onTap_runningActionsCount = 0;
} else if (window.obj1882_onTap_runningActionsCount == 0) {
	obj1882_onTap_actionGroup1();
}
}






















};
obj1882_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1882_onTap_activeActionGroupIndex = -1;
		$("#obj1882").trigger("obj1882_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1882) {
				console.warn("de-queueing event obj1882." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1882").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1882_onTap_activeActionGroupIndex = 1;
	























};
obj1873_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1873_onTap_activeActionGroupIndex = -1;
		$("#obj1873").trigger("obj1873_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1873) {
				console.warn("de-queueing event obj1873." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1873").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1873_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj3298
(function(){
	window.obj1873_onTap_runningActionsCount = obj1873_onTap_runningActionsCount + 1;

	var selector = "#obj3298";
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
					window.obj1873_onTap_runningActionsCount = window.obj1873_onTap_runningActionsCount - 1;
if (window.obj1873_onTap_runningActionsCount < 0) {
	window.obj1873_onTap_runningActionsCount = 0;
} else if (window.obj1873_onTap_runningActionsCount == 0) {
	obj1873_onTap_actionGroup1();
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
				window.obj1873_onTap_runningActionsCount = window.obj1873_onTap_runningActionsCount - 1;
if (window.obj1873_onTap_runningActionsCount < 0) {
	window.obj1873_onTap_runningActionsCount = 0;
} else if (window.obj1873_onTap_runningActionsCount == 0) {
	obj1873_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1873_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1873_onTap_activeActionGroupIndex = -1;
		$("#obj1873").trigger("obj1873_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1873) {
				console.warn("de-queueing event obj1873." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1873").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1873_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj3298 
playMovie_1876();
function playMovie_1876() {
	window.obj1873_onTap_runningActionsCount = obj1873_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3298")[0];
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
		    window.obj1873_onTap_runningActionsCount = window.obj1873_onTap_runningActionsCount - 1;
if (window.obj1873_onTap_runningActionsCount < 0) {
	window.obj1873_onTap_runningActionsCount = 0;
} else if (window.obj1873_onTap_runningActionsCount == 0) {
	obj1873_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1873_onTap_runningActionsCount = window.obj1873_onTap_runningActionsCount - 1;
if (window.obj1873_onTap_runningActionsCount < 0) {
	window.obj1873_onTap_runningActionsCount = 0;
} else if (window.obj1873_onTap_runningActionsCount == 0) {
	obj1873_onTap_actionGroup2();
}
	}
}



















};
obj1873_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1873_onTap_activeActionGroupIndex = -1;
		$("#obj1873").trigger("obj1873_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1873) {
				console.warn("de-queueing event obj1873." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1873").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1873_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1873 
hide_1877();
function hide_1877() {
	var selector = "#obj1873";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1873_onTap_runningActionsCount = obj1873_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1873_onTap_runningActionsCount = window.obj1873_onTap_runningActionsCount - 1;
if (window.obj1873_onTap_runningActionsCount < 0) {
	window.obj1873_onTap_runningActionsCount = 0;
} else if (window.obj1873_onTap_runningActionsCount == 0) {
	obj1873_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1877(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1873_onTap_runningActionsCount = window.obj1873_onTap_runningActionsCount - 1;
if (window.obj1873_onTap_runningActionsCount < 0) {
	window.obj1873_onTap_runningActionsCount = 0;
} else if (window.obj1873_onTap_runningActionsCount == 0) {
	obj1873_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1873_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1873_onTap_activeActionGroupIndex = -1;
		$("#obj1873").trigger("obj1873_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1873) {
				console.warn("de-queueing event obj1873." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1873").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1873_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1866
(function(){
	window.obj1873_onTap_runningActionsCount = obj1873_onTap_runningActionsCount + 1;

	var selector = "#obj1866";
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
					window.obj1873_onTap_runningActionsCount = window.obj1873_onTap_runningActionsCount - 1;
if (window.obj1873_onTap_runningActionsCount < 0) {
	window.obj1873_onTap_runningActionsCount = 0;
} else if (window.obj1873_onTap_runningActionsCount == 0) {
	obj1873_onTap_actionGroup4();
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
				window.obj1873_onTap_runningActionsCount = window.obj1873_onTap_runningActionsCount - 1;
if (window.obj1873_onTap_runningActionsCount < 0) {
	window.obj1873_onTap_runningActionsCount = 0;
} else if (window.obj1873_onTap_runningActionsCount == 0) {
	obj1873_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1873_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1873_onTap_activeActionGroupIndex = -1;
		$("#obj1873").trigger("obj1873_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1873) {
				console.warn("de-queueing event obj1873." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1873").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1873_onTap_activeActionGroupIndex = 4;
	























};
obj1866_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1866_onTap_activeActionGroupIndex = -1;
		$("#obj1866").trigger("obj1866_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1866) {
				console.warn("de-queueing event obj1866." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1866").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1866_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3298 
hide_1869();
function hide_1869() {
	var selector = "#obj3298";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1866_onTap_runningActionsCount = obj1866_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1866_onTap_runningActionsCount = window.obj1866_onTap_runningActionsCount - 1;
if (window.obj1866_onTap_runningActionsCount < 0) {
	window.obj1866_onTap_runningActionsCount = 0;
} else if (window.obj1866_onTap_runningActionsCount == 0) {
	obj1866_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1869(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1866_onTap_runningActionsCount = window.obj1866_onTap_runningActionsCount - 1;
if (window.obj1866_onTap_runningActionsCount < 0) {
	window.obj1866_onTap_runningActionsCount = 0;
} else if (window.obj1866_onTap_runningActionsCount == 0) {
	obj1866_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1866 
hide_1870();
function hide_1870() {
	var selector = "#obj1866";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1866_onTap_runningActionsCount = obj1866_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1866_onTap_runningActionsCount = window.obj1866_onTap_runningActionsCount - 1;
if (window.obj1866_onTap_runningActionsCount < 0) {
	window.obj1866_onTap_runningActionsCount = 0;
} else if (window.obj1866_onTap_runningActionsCount == 0) {
	obj1866_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1870(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1866_onTap_runningActionsCount = window.obj1866_onTap_runningActionsCount - 1;
if (window.obj1866_onTap_runningActionsCount < 0) {
	window.obj1866_onTap_runningActionsCount = 0;
} else if (window.obj1866_onTap_runningActionsCount == 0) {
	obj1866_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1873
(function(){
	window.obj1866_onTap_runningActionsCount = obj1866_onTap_runningActionsCount + 1;

	var selector = "#obj1873";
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
					window.obj1866_onTap_runningActionsCount = window.obj1866_onTap_runningActionsCount - 1;
if (window.obj1866_onTap_runningActionsCount < 0) {
	window.obj1866_onTap_runningActionsCount = 0;
} else if (window.obj1866_onTap_runningActionsCount == 0) {
	obj1866_onTap_actionGroup1();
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
				window.obj1866_onTap_runningActionsCount = window.obj1866_onTap_runningActionsCount - 1;
if (window.obj1866_onTap_runningActionsCount < 0) {
	window.obj1866_onTap_runningActionsCount = 0;
} else if (window.obj1866_onTap_runningActionsCount == 0) {
	obj1866_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj3298 
stopMovie_1868();
function stopMovie_1868() {
	window.obj1866_onTap_runningActionsCount = obj1866_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3298")[0];
	myVideo.pause();
	window.obj1866_onTap_runningActionsCount = window.obj1866_onTap_runningActionsCount - 1;
if (window.obj1866_onTap_runningActionsCount < 0) {
	window.obj1866_onTap_runningActionsCount = 0;
} else if (window.obj1866_onTap_runningActionsCount == 0) {
	obj1866_onTap_actionGroup1();
}
}


















};
obj1866_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1866_onTap_activeActionGroupIndex = -1;
		$("#obj1866").trigger("obj1866_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1866) {
				console.warn("de-queueing event obj1866." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1866").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1866_onTap_activeActionGroupIndex = 1;
	























};
obj1863_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1863_onTap_activeActionGroupIndex = -1;
		$("#obj1863").trigger("obj1863_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1863) {
				console.warn("de-queueing event obj1863." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1863").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1863_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1865();
function goToPage_1865() {
	window.obj1863_onTap_runningActionsCount = obj1863_onTap_runningActionsCount + 1;
	$("#anchor145")[0].click();
	window.obj1863_onTap_runningActionsCount = window.obj1863_onTap_runningActionsCount - 1;
if (window.obj1863_onTap_runningActionsCount < 0) {
	window.obj1863_onTap_runningActionsCount = 0;
} else if (window.obj1863_onTap_runningActionsCount == 0) {
	obj1863_onTap_actionGroup1();
}
}






















};
obj1863_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1863_onTap_activeActionGroupIndex = -1;
		$("#obj1863").trigger("obj1863_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1863) {
				console.warn("de-queueing event obj1863." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1863").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1863_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

































/*
 *
 *   obj2234: Event Touch Down
 *
 */
$("#obj2234").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2234_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2234_onTap is still running");
	return;
}
var obj2234_onTap_runningActionsCount = 0;
var obj2234_onTap_loopCount = 0;
obj2234_onTap_actionGroup0();
});




















/*
 *
 *   obj1885: Event Touch Down
 *
 */
$("#obj1885").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1885_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1885_onTap is still running");
	return;
}
var obj1885_onTap_runningActionsCount = 0;
var obj1885_onTap_loopCount = 0;
obj1885_onTap_actionGroup0();
});










/*
 *
 *   obj1882: Event Touch Down
 *
 */
$("#obj1882").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1882_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1882_onTap is still running");
	return;
}
var obj1882_onTap_runningActionsCount = 0;
var obj1882_onTap_loopCount = 0;
obj1882_onTap_actionGroup0();
});










/*
 *
 *   obj1873: Event Touch Down
 *
 */
$("#obj1873").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1873_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1873_onTap is still running");
	return;
}
var obj1873_onTap_runningActionsCount = 0;
var obj1873_onTap_loopCount = 0;
obj1873_onTap_actionGroup0();
});










/*
 *
 *   obj1866: Event Touch Down
 *
 */
$("#obj1866").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1866_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1866_onTap is still running");
	return;
}
var obj1866_onTap_runningActionsCount = 0;
var obj1866_onTap_loopCount = 0;
obj1866_onTap_actionGroup0();
});




















/*
 *
 *   obj1863: Event Touch Down
 *
 */
$("#obj1863").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1863_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1863_onTap is still running");
	return;
}
var obj1863_onTap_runningActionsCount = 0;
var obj1863_onTap_loopCount = 0;
obj1863_onTap_actionGroup0();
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
	
$("#obj1893").trigger('SCEventShow');
$("#obj1888").trigger('SCEventShow');
$("#obj2234").trigger('SCEventShow');
$("#obj1861").trigger('SCEventShow');
$("#obj1885").trigger('SCEventShow');
$("#obj1882").trigger('SCEventShow');
$("#obj1873").trigger('SCEventShow');
$("#obj1879").trigger('SCEventShow');
$("#obj1863").trigger('SCEventShow');
	
});