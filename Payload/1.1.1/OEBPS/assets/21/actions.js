pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 2039;
pubcoder.page.title = pubcoder.page.title || "21";
pubcoder.page.number = pubcoder.page.number || 21;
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
var obj2240_onTap_activeActionGroupIndex = -1;
var obj2240_onTap_runningActionsCount = 0;
var obj2240_onTap_loopCount = 0;
var obj2080_onTap_activeActionGroupIndex = -1;
var obj2080_onTap_runningActionsCount = 0;
var obj2080_onTap_loopCount = 0;
var obj2077_onTap_activeActionGroupIndex = -1;
var obj2077_onTap_runningActionsCount = 0;
var obj2077_onTap_loopCount = 0;
var obj2068_onTap_activeActionGroupIndex = -1;
var obj2068_onTap_runningActionsCount = 0;
var obj2068_onTap_loopCount = 0;
var obj2061_onTap_activeActionGroupIndex = -1;
var obj2061_onTap_runningActionsCount = 0;
var obj2061_onTap_loopCount = 0;
var obj2058_onTap_activeActionGroupIndex = -1;
var obj2058_onTap_runningActionsCount = 0;
var obj2058_onTap_loopCount = 0;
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
		
obj2240_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2240_onTap_activeActionGroupIndex = -1;
		$("#obj2240").trigger("obj2240_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2240) {
				console.warn("de-queueing event obj2240." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2240").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2240_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2242();
function goToPage_2242() {
	window.obj2240_onTap_runningActionsCount = obj2240_onTap_runningActionsCount + 1;
	$("#anchor156")[0].click();
	window.obj2240_onTap_runningActionsCount = window.obj2240_onTap_runningActionsCount - 1;
if (window.obj2240_onTap_runningActionsCount < 0) {
	window.obj2240_onTap_runningActionsCount = 0;
} else if (window.obj2240_onTap_runningActionsCount == 0) {
	obj2240_onTap_actionGroup1();
}
}






















};
obj2240_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2240_onTap_activeActionGroupIndex = -1;
		$("#obj2240").trigger("obj2240_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2240) {
				console.warn("de-queueing event obj2240." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2240").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2240_onTap_activeActionGroupIndex = 1;
	























};
obj2080_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2080_onTap_activeActionGroupIndex = -1;
		$("#obj2080").trigger("obj2080_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2080) {
				console.warn("de-queueing event obj2080." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2080").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2080_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2082();
function goToPage_2082() {
	window.obj2080_onTap_runningActionsCount = obj2080_onTap_runningActionsCount + 1;
	$("#anchor157")[0].click();
	window.obj2080_onTap_runningActionsCount = window.obj2080_onTap_runningActionsCount - 1;
if (window.obj2080_onTap_runningActionsCount < 0) {
	window.obj2080_onTap_runningActionsCount = 0;
} else if (window.obj2080_onTap_runningActionsCount == 0) {
	obj2080_onTap_actionGroup1();
}
}






















};
obj2080_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2080_onTap_activeActionGroupIndex = -1;
		$("#obj2080").trigger("obj2080_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2080) {
				console.warn("de-queueing event obj2080." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2080").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2080_onTap_activeActionGroupIndex = 1;
	























};
obj2077_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2077_onTap_activeActionGroupIndex = -1;
		$("#obj2077").trigger("obj2077_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2077) {
				console.warn("de-queueing event obj2077." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2077").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2077_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2079();
function goToPage_2079() {
	window.obj2077_onTap_runningActionsCount = obj2077_onTap_runningActionsCount + 1;
	$("#anchor158")[0].click();
	window.obj2077_onTap_runningActionsCount = window.obj2077_onTap_runningActionsCount - 1;
if (window.obj2077_onTap_runningActionsCount < 0) {
	window.obj2077_onTap_runningActionsCount = 0;
} else if (window.obj2077_onTap_runningActionsCount == 0) {
	obj2077_onTap_actionGroup1();
}
}






















};
obj2077_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2077_onTap_activeActionGroupIndex = -1;
		$("#obj2077").trigger("obj2077_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2077) {
				console.warn("de-queueing event obj2077." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2077").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2077_onTap_activeActionGroupIndex = 1;
	























};
obj2068_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2068_onTap_activeActionGroupIndex = -1;
		$("#obj2068").trigger("obj2068_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2068) {
				console.warn("de-queueing event obj2068." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2068").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2068_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj3304
(function(){
	window.obj2068_onTap_runningActionsCount = obj2068_onTap_runningActionsCount + 1;

	var selector = "#obj3304";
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
					window.obj2068_onTap_runningActionsCount = window.obj2068_onTap_runningActionsCount - 1;
if (window.obj2068_onTap_runningActionsCount < 0) {
	window.obj2068_onTap_runningActionsCount = 0;
} else if (window.obj2068_onTap_runningActionsCount == 0) {
	obj2068_onTap_actionGroup1();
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
				window.obj2068_onTap_runningActionsCount = window.obj2068_onTap_runningActionsCount - 1;
if (window.obj2068_onTap_runningActionsCount < 0) {
	window.obj2068_onTap_runningActionsCount = 0;
} else if (window.obj2068_onTap_runningActionsCount == 0) {
	obj2068_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj2068_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2068_onTap_activeActionGroupIndex = -1;
		$("#obj2068").trigger("obj2068_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2068) {
				console.warn("de-queueing event obj2068." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2068").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2068_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj3304 
playMovie_2071();
function playMovie_2071() {
	window.obj2068_onTap_runningActionsCount = obj2068_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3304")[0];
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
		    window.obj2068_onTap_runningActionsCount = window.obj2068_onTap_runningActionsCount - 1;
if (window.obj2068_onTap_runningActionsCount < 0) {
	window.obj2068_onTap_runningActionsCount = 0;
} else if (window.obj2068_onTap_runningActionsCount == 0) {
	obj2068_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj2068_onTap_runningActionsCount = window.obj2068_onTap_runningActionsCount - 1;
if (window.obj2068_onTap_runningActionsCount < 0) {
	window.obj2068_onTap_runningActionsCount = 0;
} else if (window.obj2068_onTap_runningActionsCount == 0) {
	obj2068_onTap_actionGroup2();
}
	}
}



















};
obj2068_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2068_onTap_activeActionGroupIndex = -1;
		$("#obj2068").trigger("obj2068_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2068) {
				console.warn("de-queueing event obj2068." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2068").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2068_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj2068 
hide_2072();
function hide_2072() {
	var selector = "#obj2068";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2068_onTap_runningActionsCount = obj2068_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2068_onTap_runningActionsCount = window.obj2068_onTap_runningActionsCount - 1;
if (window.obj2068_onTap_runningActionsCount < 0) {
	window.obj2068_onTap_runningActionsCount = 0;
} else if (window.obj2068_onTap_runningActionsCount == 0) {
	obj2068_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2072(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2068_onTap_runningActionsCount = window.obj2068_onTap_runningActionsCount - 1;
if (window.obj2068_onTap_runningActionsCount < 0) {
	window.obj2068_onTap_runningActionsCount = 0;
} else if (window.obj2068_onTap_runningActionsCount == 0) {
	obj2068_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj2068_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2068_onTap_activeActionGroupIndex = -1;
		$("#obj2068").trigger("obj2068_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2068) {
				console.warn("de-queueing event obj2068." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2068").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2068_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj2061
(function(){
	window.obj2068_onTap_runningActionsCount = obj2068_onTap_runningActionsCount + 1;

	var selector = "#obj2061";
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
					window.obj2068_onTap_runningActionsCount = window.obj2068_onTap_runningActionsCount - 1;
if (window.obj2068_onTap_runningActionsCount < 0) {
	window.obj2068_onTap_runningActionsCount = 0;
} else if (window.obj2068_onTap_runningActionsCount == 0) {
	obj2068_onTap_actionGroup4();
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
				window.obj2068_onTap_runningActionsCount = window.obj2068_onTap_runningActionsCount - 1;
if (window.obj2068_onTap_runningActionsCount < 0) {
	window.obj2068_onTap_runningActionsCount = 0;
} else if (window.obj2068_onTap_runningActionsCount == 0) {
	obj2068_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj2068_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2068_onTap_activeActionGroupIndex = -1;
		$("#obj2068").trigger("obj2068_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2068) {
				console.warn("de-queueing event obj2068." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2068").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2068_onTap_activeActionGroupIndex = 4;
	























};
obj2061_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2061_onTap_activeActionGroupIndex = -1;
		$("#obj2061").trigger("obj2061_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2061) {
				console.warn("de-queueing event obj2061." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2061").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2061_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3304 
hide_2064();
function hide_2064() {
	var selector = "#obj3304";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2061_onTap_runningActionsCount = obj2061_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2061_onTap_runningActionsCount = window.obj2061_onTap_runningActionsCount - 1;
if (window.obj2061_onTap_runningActionsCount < 0) {
	window.obj2061_onTap_runningActionsCount = 0;
} else if (window.obj2061_onTap_runningActionsCount == 0) {
	obj2061_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2064(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2061_onTap_runningActionsCount = window.obj2061_onTap_runningActionsCount - 1;
if (window.obj2061_onTap_runningActionsCount < 0) {
	window.obj2061_onTap_runningActionsCount = 0;
} else if (window.obj2061_onTap_runningActionsCount == 0) {
	obj2061_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj2061 
hide_2065();
function hide_2065() {
	var selector = "#obj2061";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj2061_onTap_runningActionsCount = obj2061_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj2061_onTap_runningActionsCount = window.obj2061_onTap_runningActionsCount - 1;
if (window.obj2061_onTap_runningActionsCount < 0) {
	window.obj2061_onTap_runningActionsCount = 0;
} else if (window.obj2061_onTap_runningActionsCount == 0) {
	obj2061_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_2065(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj2061_onTap_runningActionsCount = window.obj2061_onTap_runningActionsCount - 1;
if (window.obj2061_onTap_runningActionsCount < 0) {
	window.obj2061_onTap_runningActionsCount = 0;
} else if (window.obj2061_onTap_runningActionsCount == 0) {
	obj2061_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj2068
(function(){
	window.obj2061_onTap_runningActionsCount = obj2061_onTap_runningActionsCount + 1;

	var selector = "#obj2068";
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
					window.obj2061_onTap_runningActionsCount = window.obj2061_onTap_runningActionsCount - 1;
if (window.obj2061_onTap_runningActionsCount < 0) {
	window.obj2061_onTap_runningActionsCount = 0;
} else if (window.obj2061_onTap_runningActionsCount == 0) {
	obj2061_onTap_actionGroup1();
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
				window.obj2061_onTap_runningActionsCount = window.obj2061_onTap_runningActionsCount - 1;
if (window.obj2061_onTap_runningActionsCount < 0) {
	window.obj2061_onTap_runningActionsCount = 0;
} else if (window.obj2061_onTap_runningActionsCount == 0) {
	obj2061_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj3304 
stopMovie_2063();
function stopMovie_2063() {
	window.obj2061_onTap_runningActionsCount = obj2061_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3304")[0];
	myVideo.pause();
	window.obj2061_onTap_runningActionsCount = window.obj2061_onTap_runningActionsCount - 1;
if (window.obj2061_onTap_runningActionsCount < 0) {
	window.obj2061_onTap_runningActionsCount = 0;
} else if (window.obj2061_onTap_runningActionsCount == 0) {
	obj2061_onTap_actionGroup1();
}
}


















};
obj2061_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2061_onTap_activeActionGroupIndex = -1;
		$("#obj2061").trigger("obj2061_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2061) {
				console.warn("de-queueing event obj2061." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2061").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2061_onTap_activeActionGroupIndex = 1;
	























};
obj2058_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2058_onTap_activeActionGroupIndex = -1;
		$("#obj2058").trigger("obj2058_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2058) {
				console.warn("de-queueing event obj2058." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2058").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2058_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2060();
function goToPage_2060() {
	window.obj2058_onTap_runningActionsCount = obj2058_onTap_runningActionsCount + 1;
	$("#anchor159")[0].click();
	window.obj2058_onTap_runningActionsCount = window.obj2058_onTap_runningActionsCount - 1;
if (window.obj2058_onTap_runningActionsCount < 0) {
	window.obj2058_onTap_runningActionsCount = 0;
} else if (window.obj2058_onTap_runningActionsCount == 0) {
	obj2058_onTap_actionGroup1();
}
}






















};
obj2058_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2058_onTap_activeActionGroupIndex = -1;
		$("#obj2058").trigger("obj2058_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2058) {
				console.warn("de-queueing event obj2058." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2058").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2058_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

































/*
 *
 *   obj2240: Event Touch Down
 *
 */
$("#obj2240").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2240_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2240_onTap is still running");
	return;
}
var obj2240_onTap_runningActionsCount = 0;
var obj2240_onTap_loopCount = 0;
obj2240_onTap_actionGroup0();
});




















/*
 *
 *   obj2080: Event Touch Down
 *
 */
$("#obj2080").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2080_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2080_onTap is still running");
	return;
}
var obj2080_onTap_runningActionsCount = 0;
var obj2080_onTap_loopCount = 0;
obj2080_onTap_actionGroup0();
});










/*
 *
 *   obj2077: Event Touch Down
 *
 */
$("#obj2077").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2077_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2077_onTap is still running");
	return;
}
var obj2077_onTap_runningActionsCount = 0;
var obj2077_onTap_loopCount = 0;
obj2077_onTap_actionGroup0();
});










/*
 *
 *   obj2068: Event Touch Down
 *
 */
$("#obj2068").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2068_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2068_onTap is still running");
	return;
}
var obj2068_onTap_runningActionsCount = 0;
var obj2068_onTap_loopCount = 0;
obj2068_onTap_actionGroup0();
});










/*
 *
 *   obj2061: Event Touch Down
 *
 */
$("#obj2061").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2061_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2061_onTap is still running");
	return;
}
var obj2061_onTap_runningActionsCount = 0;
var obj2061_onTap_loopCount = 0;
obj2061_onTap_actionGroup0();
});




















/*
 *
 *   obj2058: Event Touch Down
 *
 */
$("#obj2058").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2058_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2058_onTap is still running");
	return;
}
var obj2058_onTap_runningActionsCount = 0;
var obj2058_onTap_loopCount = 0;
obj2058_onTap_actionGroup0();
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
	
$("#obj2139").trigger('SCEventShow');
$("#obj2083").trigger('SCEventShow');
$("#obj2240").trigger('SCEventShow');
$("#obj2056").trigger('SCEventShow');
$("#obj2080").trigger('SCEventShow');
$("#obj2077").trigger('SCEventShow');
$("#obj2068").trigger('SCEventShow');
$("#obj2074").trigger('SCEventShow');
$("#obj2058").trigger('SCEventShow');
	
});