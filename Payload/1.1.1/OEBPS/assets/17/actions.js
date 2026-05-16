pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 1754;
pubcoder.page.title = pubcoder.page.title || "17";
pubcoder.page.number = pubcoder.page.number || 17;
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
var obj2228_onTap_activeActionGroupIndex = -1;
var obj2228_onTap_runningActionsCount = 0;
var obj2228_onTap_loopCount = 0;
var obj1795_onTap_activeActionGroupIndex = -1;
var obj1795_onTap_runningActionsCount = 0;
var obj1795_onTap_loopCount = 0;
var obj1792_onTap_activeActionGroupIndex = -1;
var obj1792_onTap_runningActionsCount = 0;
var obj1792_onTap_loopCount = 0;
var obj1783_onTap_activeActionGroupIndex = -1;
var obj1783_onTap_runningActionsCount = 0;
var obj1783_onTap_loopCount = 0;
var obj1776_onTap_activeActionGroupIndex = -1;
var obj1776_onTap_runningActionsCount = 0;
var obj1776_onTap_loopCount = 0;
var obj1773_onTap_activeActionGroupIndex = -1;
var obj1773_onTap_runningActionsCount = 0;
var obj1773_onTap_loopCount = 0;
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
		
obj2228_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2228_onTap_activeActionGroupIndex = -1;
		$("#obj2228").trigger("obj2228_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2228) {
				console.warn("de-queueing event obj2228." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2228").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2228_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2230();
function goToPage_2230() {
	window.obj2228_onTap_runningActionsCount = obj2228_onTap_runningActionsCount + 1;
	$("#anchor128")[0].click();
	window.obj2228_onTap_runningActionsCount = window.obj2228_onTap_runningActionsCount - 1;
if (window.obj2228_onTap_runningActionsCount < 0) {
	window.obj2228_onTap_runningActionsCount = 0;
} else if (window.obj2228_onTap_runningActionsCount == 0) {
	obj2228_onTap_actionGroup1();
}
}






















};
obj2228_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2228_onTap_activeActionGroupIndex = -1;
		$("#obj2228").trigger("obj2228_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2228) {
				console.warn("de-queueing event obj2228." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2228").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2228_onTap_activeActionGroupIndex = 1;
	























};
obj1795_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1795_onTap_activeActionGroupIndex = -1;
		$("#obj1795").trigger("obj1795_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1795) {
				console.warn("de-queueing event obj1795." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1795").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1795_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1797();
function goToPage_1797() {
	window.obj1795_onTap_runningActionsCount = obj1795_onTap_runningActionsCount + 1;
	$("#anchor129")[0].click();
	window.obj1795_onTap_runningActionsCount = window.obj1795_onTap_runningActionsCount - 1;
if (window.obj1795_onTap_runningActionsCount < 0) {
	window.obj1795_onTap_runningActionsCount = 0;
} else if (window.obj1795_onTap_runningActionsCount == 0) {
	obj1795_onTap_actionGroup1();
}
}






















};
obj1795_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1795_onTap_activeActionGroupIndex = -1;
		$("#obj1795").trigger("obj1795_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1795) {
				console.warn("de-queueing event obj1795." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1795").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1795_onTap_activeActionGroupIndex = 1;
	























};
obj1792_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1792_onTap_activeActionGroupIndex = -1;
		$("#obj1792").trigger("obj1792_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1792) {
				console.warn("de-queueing event obj1792." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1792").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1792_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1794();
function goToPage_1794() {
	window.obj1792_onTap_runningActionsCount = obj1792_onTap_runningActionsCount + 1;
	$("#anchor130")[0].click();
	window.obj1792_onTap_runningActionsCount = window.obj1792_onTap_runningActionsCount - 1;
if (window.obj1792_onTap_runningActionsCount < 0) {
	window.obj1792_onTap_runningActionsCount = 0;
} else if (window.obj1792_onTap_runningActionsCount == 0) {
	obj1792_onTap_actionGroup1();
}
}






















};
obj1792_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1792_onTap_activeActionGroupIndex = -1;
		$("#obj1792").trigger("obj1792_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1792) {
				console.warn("de-queueing event obj1792." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1792").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1792_onTap_activeActionGroupIndex = 1;
	























};
obj1783_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1783_onTap_activeActionGroupIndex = -1;
		$("#obj1783").trigger("obj1783_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1783) {
				console.warn("de-queueing event obj1783." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1783").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1783_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj3292
(function(){
	window.obj1783_onTap_runningActionsCount = obj1783_onTap_runningActionsCount + 1;

	var selector = "#obj3292";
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
					window.obj1783_onTap_runningActionsCount = window.obj1783_onTap_runningActionsCount - 1;
if (window.obj1783_onTap_runningActionsCount < 0) {
	window.obj1783_onTap_runningActionsCount = 0;
} else if (window.obj1783_onTap_runningActionsCount == 0) {
	obj1783_onTap_actionGroup1();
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
				window.obj1783_onTap_runningActionsCount = window.obj1783_onTap_runningActionsCount - 1;
if (window.obj1783_onTap_runningActionsCount < 0) {
	window.obj1783_onTap_runningActionsCount = 0;
} else if (window.obj1783_onTap_runningActionsCount == 0) {
	obj1783_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1783_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1783_onTap_activeActionGroupIndex = -1;
		$("#obj1783").trigger("obj1783_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1783) {
				console.warn("de-queueing event obj1783." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1783").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1783_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj3292 
playMovie_1786();
function playMovie_1786() {
	window.obj1783_onTap_runningActionsCount = obj1783_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3292")[0];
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
		    window.obj1783_onTap_runningActionsCount = window.obj1783_onTap_runningActionsCount - 1;
if (window.obj1783_onTap_runningActionsCount < 0) {
	window.obj1783_onTap_runningActionsCount = 0;
} else if (window.obj1783_onTap_runningActionsCount == 0) {
	obj1783_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1783_onTap_runningActionsCount = window.obj1783_onTap_runningActionsCount - 1;
if (window.obj1783_onTap_runningActionsCount < 0) {
	window.obj1783_onTap_runningActionsCount = 0;
} else if (window.obj1783_onTap_runningActionsCount == 0) {
	obj1783_onTap_actionGroup2();
}
	}
}



















};
obj1783_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1783_onTap_activeActionGroupIndex = -1;
		$("#obj1783").trigger("obj1783_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1783) {
				console.warn("de-queueing event obj1783." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1783").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1783_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1783 
hide_1787();
function hide_1787() {
	var selector = "#obj1783";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1783_onTap_runningActionsCount = obj1783_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1783_onTap_runningActionsCount = window.obj1783_onTap_runningActionsCount - 1;
if (window.obj1783_onTap_runningActionsCount < 0) {
	window.obj1783_onTap_runningActionsCount = 0;
} else if (window.obj1783_onTap_runningActionsCount == 0) {
	obj1783_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1787(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1783_onTap_runningActionsCount = window.obj1783_onTap_runningActionsCount - 1;
if (window.obj1783_onTap_runningActionsCount < 0) {
	window.obj1783_onTap_runningActionsCount = 0;
} else if (window.obj1783_onTap_runningActionsCount == 0) {
	obj1783_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1783_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1783_onTap_activeActionGroupIndex = -1;
		$("#obj1783").trigger("obj1783_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1783) {
				console.warn("de-queueing event obj1783." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1783").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1783_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1776
(function(){
	window.obj1783_onTap_runningActionsCount = obj1783_onTap_runningActionsCount + 1;

	var selector = "#obj1776";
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
					window.obj1783_onTap_runningActionsCount = window.obj1783_onTap_runningActionsCount - 1;
if (window.obj1783_onTap_runningActionsCount < 0) {
	window.obj1783_onTap_runningActionsCount = 0;
} else if (window.obj1783_onTap_runningActionsCount == 0) {
	obj1783_onTap_actionGroup4();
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
				window.obj1783_onTap_runningActionsCount = window.obj1783_onTap_runningActionsCount - 1;
if (window.obj1783_onTap_runningActionsCount < 0) {
	window.obj1783_onTap_runningActionsCount = 0;
} else if (window.obj1783_onTap_runningActionsCount == 0) {
	obj1783_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1783_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1783_onTap_activeActionGroupIndex = -1;
		$("#obj1783").trigger("obj1783_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1783) {
				console.warn("de-queueing event obj1783." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1783").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1783_onTap_activeActionGroupIndex = 4;
	























};
obj1776_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1776_onTap_activeActionGroupIndex = -1;
		$("#obj1776").trigger("obj1776_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1776) {
				console.warn("de-queueing event obj1776." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1776").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1776_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3292 
hide_1779();
function hide_1779() {
	var selector = "#obj3292";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1776_onTap_runningActionsCount = obj1776_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1776_onTap_runningActionsCount = window.obj1776_onTap_runningActionsCount - 1;
if (window.obj1776_onTap_runningActionsCount < 0) {
	window.obj1776_onTap_runningActionsCount = 0;
} else if (window.obj1776_onTap_runningActionsCount == 0) {
	obj1776_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1779(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1776_onTap_runningActionsCount = window.obj1776_onTap_runningActionsCount - 1;
if (window.obj1776_onTap_runningActionsCount < 0) {
	window.obj1776_onTap_runningActionsCount = 0;
} else if (window.obj1776_onTap_runningActionsCount == 0) {
	obj1776_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1776 
hide_1780();
function hide_1780() {
	var selector = "#obj1776";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1776_onTap_runningActionsCount = obj1776_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1776_onTap_runningActionsCount = window.obj1776_onTap_runningActionsCount - 1;
if (window.obj1776_onTap_runningActionsCount < 0) {
	window.obj1776_onTap_runningActionsCount = 0;
} else if (window.obj1776_onTap_runningActionsCount == 0) {
	obj1776_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1780(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1776_onTap_runningActionsCount = window.obj1776_onTap_runningActionsCount - 1;
if (window.obj1776_onTap_runningActionsCount < 0) {
	window.obj1776_onTap_runningActionsCount = 0;
} else if (window.obj1776_onTap_runningActionsCount == 0) {
	obj1776_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1783
(function(){
	window.obj1776_onTap_runningActionsCount = obj1776_onTap_runningActionsCount + 1;

	var selector = "#obj1783";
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
					window.obj1776_onTap_runningActionsCount = window.obj1776_onTap_runningActionsCount - 1;
if (window.obj1776_onTap_runningActionsCount < 0) {
	window.obj1776_onTap_runningActionsCount = 0;
} else if (window.obj1776_onTap_runningActionsCount == 0) {
	obj1776_onTap_actionGroup1();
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
				window.obj1776_onTap_runningActionsCount = window.obj1776_onTap_runningActionsCount - 1;
if (window.obj1776_onTap_runningActionsCount < 0) {
	window.obj1776_onTap_runningActionsCount = 0;
} else if (window.obj1776_onTap_runningActionsCount == 0) {
	obj1776_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj3292 
stopMovie_1778();
function stopMovie_1778() {
	window.obj1776_onTap_runningActionsCount = obj1776_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3292")[0];
	myVideo.pause();
	window.obj1776_onTap_runningActionsCount = window.obj1776_onTap_runningActionsCount - 1;
if (window.obj1776_onTap_runningActionsCount < 0) {
	window.obj1776_onTap_runningActionsCount = 0;
} else if (window.obj1776_onTap_runningActionsCount == 0) {
	obj1776_onTap_actionGroup1();
}
}


















};
obj1776_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1776_onTap_activeActionGroupIndex = -1;
		$("#obj1776").trigger("obj1776_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1776) {
				console.warn("de-queueing event obj1776." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1776").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1776_onTap_activeActionGroupIndex = 1;
	























};
obj1773_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1773_onTap_activeActionGroupIndex = -1;
		$("#obj1773").trigger("obj1773_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1773) {
				console.warn("de-queueing event obj1773." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1773").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1773_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1775();
function goToPage_1775() {
	window.obj1773_onTap_runningActionsCount = obj1773_onTap_runningActionsCount + 1;
	$("#anchor131")[0].click();
	window.obj1773_onTap_runningActionsCount = window.obj1773_onTap_runningActionsCount - 1;
if (window.obj1773_onTap_runningActionsCount < 0) {
	window.obj1773_onTap_runningActionsCount = 0;
} else if (window.obj1773_onTap_runningActionsCount == 0) {
	obj1773_onTap_actionGroup1();
}
}






















};
obj1773_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1773_onTap_activeActionGroupIndex = -1;
		$("#obj1773").trigger("obj1773_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1773) {
				console.warn("de-queueing event obj1773." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1773").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1773_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

































/*
 *
 *   obj2228: Event Touch Down
 *
 */
$("#obj2228").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2228_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2228_onTap is still running");
	return;
}
var obj2228_onTap_runningActionsCount = 0;
var obj2228_onTap_loopCount = 0;
obj2228_onTap_actionGroup0();
});




















/*
 *
 *   obj1795: Event Touch Down
 *
 */
$("#obj1795").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1795_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1795_onTap is still running");
	return;
}
var obj1795_onTap_runningActionsCount = 0;
var obj1795_onTap_loopCount = 0;
obj1795_onTap_actionGroup0();
});










/*
 *
 *   obj1792: Event Touch Down
 *
 */
$("#obj1792").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1792_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1792_onTap is still running");
	return;
}
var obj1792_onTap_runningActionsCount = 0;
var obj1792_onTap_loopCount = 0;
obj1792_onTap_actionGroup0();
});










/*
 *
 *   obj1783: Event Touch Down
 *
 */
$("#obj1783").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1783_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1783_onTap is still running");
	return;
}
var obj1783_onTap_runningActionsCount = 0;
var obj1783_onTap_loopCount = 0;
obj1783_onTap_actionGroup0();
});










/*
 *
 *   obj1776: Event Touch Down
 *
 */
$("#obj1776").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1776_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1776_onTap is still running");
	return;
}
var obj1776_onTap_runningActionsCount = 0;
var obj1776_onTap_loopCount = 0;
obj1776_onTap_actionGroup0();
});




















/*
 *
 *   obj1773: Event Touch Down
 *
 */
$("#obj1773").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1773_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1773_onTap is still running");
	return;
}
var obj1773_onTap_runningActionsCount = 0;
var obj1773_onTap_loopCount = 0;
obj1773_onTap_actionGroup0();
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
	
$("#obj1840").trigger('SCEventShow');
$("#obj1798").trigger('SCEventShow');
$("#obj2228").trigger('SCEventShow');
$("#obj1771").trigger('SCEventShow');
$("#obj1795").trigger('SCEventShow');
$("#obj1792").trigger('SCEventShow');
$("#obj1783").trigger('SCEventShow');
$("#obj1789").trigger('SCEventShow');
$("#obj1773").trigger('SCEventShow');
	
});