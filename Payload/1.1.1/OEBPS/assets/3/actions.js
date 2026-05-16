pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 634;
pubcoder.page.title = pubcoder.page.title || "3";
pubcoder.page.number = pubcoder.page.number || 3;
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
var obj662_onTap_activeActionGroupIndex = -1;
var obj662_onTap_runningActionsCount = 0;
var obj662_onTap_loopCount = 0;
var obj676_onTap_activeActionGroupIndex = -1;
var obj676_onTap_runningActionsCount = 0;
var obj676_onTap_loopCount = 0;
var obj685_onTap_activeActionGroupIndex = -1;
var obj685_onTap_runningActionsCount = 0;
var obj685_onTap_loopCount = 0;
var obj669_onTap_activeActionGroupIndex = -1;
var obj669_onTap_runningActionsCount = 0;
var obj669_onTap_loopCount = 0;
var obj691_onTap_activeActionGroupIndex = -1;
var obj691_onTap_runningActionsCount = 0;
var obj691_onTap_loopCount = 0;
var obj2274_onTap_activeActionGroupIndex = -1;
var obj2274_onTap_runningActionsCount = 0;
var obj2274_onTap_loopCount = 0;
var obj653_onTap_activeActionGroupIndex = -1;
var obj653_onTap_runningActionsCount = 0;
var obj653_onTap_loopCount = 0;
var obj679_onTap_activeActionGroupIndex = -1;
var obj679_onTap_runningActionsCount = 0;
var obj679_onTap_loopCount = 0;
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
		
obj662_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj662_onTap_activeActionGroupIndex = -1;
		$("#obj662").trigger("obj662_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 662) {
				console.warn("de-queueing event obj662." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj662").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj662_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_664();
function goToPage_664() {
	window.obj662_onTap_runningActionsCount = obj662_onTap_runningActionsCount + 1;
	$("#anchor31")[0].click();
	window.obj662_onTap_runningActionsCount = window.obj662_onTap_runningActionsCount - 1;
if (window.obj662_onTap_runningActionsCount < 0) {
	window.obj662_onTap_runningActionsCount = 0;
} else if (window.obj662_onTap_runningActionsCount == 0) {
	obj662_onTap_actionGroup1();
}
}






















};
obj662_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj662_onTap_activeActionGroupIndex = -1;
		$("#obj662").trigger("obj662_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 662) {
				console.warn("de-queueing event obj662." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj662").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj662_onTap_activeActionGroupIndex = 1;
	























};
obj676_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj676_onTap_activeActionGroupIndex = -1;
		$("#obj676").trigger("obj676_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 676) {
				console.warn("de-queueing event obj676." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj676").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj676_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_678();
function goToPage_678() {
	window.obj676_onTap_runningActionsCount = obj676_onTap_runningActionsCount + 1;
	$("#anchor32")[0].click();
	window.obj676_onTap_runningActionsCount = window.obj676_onTap_runningActionsCount - 1;
if (window.obj676_onTap_runningActionsCount < 0) {
	window.obj676_onTap_runningActionsCount = 0;
} else if (window.obj676_onTap_runningActionsCount == 0) {
	obj676_onTap_actionGroup1();
}
}






















};
obj676_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj676_onTap_activeActionGroupIndex = -1;
		$("#obj676").trigger("obj676_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 676) {
				console.warn("de-queueing event obj676." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj676").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj676_onTap_activeActionGroupIndex = 1;
	























};
obj685_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj685_onTap_activeActionGroupIndex = -1;
		$("#obj685").trigger("obj685_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 685) {
				console.warn("de-queueing event obj685." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj685").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj685_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2307
(function(){
	window.obj685_onTap_runningActionsCount = obj685_onTap_runningActionsCount + 1;

	var selector = "#obj2307";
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
					window.obj685_onTap_runningActionsCount = window.obj685_onTap_runningActionsCount - 1;
if (window.obj685_onTap_runningActionsCount < 0) {
	window.obj685_onTap_runningActionsCount = 0;
} else if (window.obj685_onTap_runningActionsCount == 0) {
	obj685_onTap_actionGroup1();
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
				window.obj685_onTap_runningActionsCount = window.obj685_onTap_runningActionsCount - 1;
if (window.obj685_onTap_runningActionsCount < 0) {
	window.obj685_onTap_runningActionsCount = 0;
} else if (window.obj685_onTap_runningActionsCount == 0) {
	obj685_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj685_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj685_onTap_activeActionGroupIndex = -1;
		$("#obj685").trigger("obj685_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 685) {
				console.warn("de-queueing event obj685." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj685").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj685_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2307 
playMovie_688();
function playMovie_688() {
	window.obj685_onTap_runningActionsCount = obj685_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2307")[0];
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
		    window.obj685_onTap_runningActionsCount = window.obj685_onTap_runningActionsCount - 1;
if (window.obj685_onTap_runningActionsCount < 0) {
	window.obj685_onTap_runningActionsCount = 0;
} else if (window.obj685_onTap_runningActionsCount == 0) {
	obj685_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj685_onTap_runningActionsCount = window.obj685_onTap_runningActionsCount - 1;
if (window.obj685_onTap_runningActionsCount < 0) {
	window.obj685_onTap_runningActionsCount = 0;
} else if (window.obj685_onTap_runningActionsCount == 0) {
	obj685_onTap_actionGroup2();
}
	}
}



















};
obj685_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj685_onTap_activeActionGroupIndex = -1;
		$("#obj685").trigger("obj685_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 685) {
				console.warn("de-queueing event obj685." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj685").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj685_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj685 
hide_689();
function hide_689() {
	var selector = "#obj685";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj685_onTap_runningActionsCount = obj685_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj685_onTap_runningActionsCount = window.obj685_onTap_runningActionsCount - 1;
if (window.obj685_onTap_runningActionsCount < 0) {
	window.obj685_onTap_runningActionsCount = 0;
} else if (window.obj685_onTap_runningActionsCount == 0) {
	obj685_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_689(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj685_onTap_runningActionsCount = window.obj685_onTap_runningActionsCount - 1;
if (window.obj685_onTap_runningActionsCount < 0) {
	window.obj685_onTap_runningActionsCount = 0;
} else if (window.obj685_onTap_runningActionsCount == 0) {
	obj685_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj685_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj685_onTap_activeActionGroupIndex = -1;
		$("#obj685").trigger("obj685_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 685) {
				console.warn("de-queueing event obj685." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj685").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj685_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj669
(function(){
	window.obj685_onTap_runningActionsCount = obj685_onTap_runningActionsCount + 1;

	var selector = "#obj669";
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
					window.obj685_onTap_runningActionsCount = window.obj685_onTap_runningActionsCount - 1;
if (window.obj685_onTap_runningActionsCount < 0) {
	window.obj685_onTap_runningActionsCount = 0;
} else if (window.obj685_onTap_runningActionsCount == 0) {
	obj685_onTap_actionGroup4();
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
				window.obj685_onTap_runningActionsCount = window.obj685_onTap_runningActionsCount - 1;
if (window.obj685_onTap_runningActionsCount < 0) {
	window.obj685_onTap_runningActionsCount = 0;
} else if (window.obj685_onTap_runningActionsCount == 0) {
	obj685_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj685_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj685_onTap_activeActionGroupIndex = -1;
		$("#obj685").trigger("obj685_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 685) {
				console.warn("de-queueing event obj685." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj685").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj685_onTap_activeActionGroupIndex = 4;
	























};
obj669_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj669_onTap_activeActionGroupIndex = -1;
		$("#obj669").trigger("obj669_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 669) {
				console.warn("de-queueing event obj669." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj669").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj669_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2307 
hide_672();
function hide_672() {
	var selector = "#obj2307";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj669_onTap_runningActionsCount = obj669_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj669_onTap_runningActionsCount = window.obj669_onTap_runningActionsCount - 1;
if (window.obj669_onTap_runningActionsCount < 0) {
	window.obj669_onTap_runningActionsCount = 0;
} else if (window.obj669_onTap_runningActionsCount == 0) {
	obj669_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_672(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj669_onTap_runningActionsCount = window.obj669_onTap_runningActionsCount - 1;
if (window.obj669_onTap_runningActionsCount < 0) {
	window.obj669_onTap_runningActionsCount = 0;
} else if (window.obj669_onTap_runningActionsCount == 0) {
	obj669_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj669 
hide_673();
function hide_673() {
	var selector = "#obj669";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj669_onTap_runningActionsCount = obj669_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj669_onTap_runningActionsCount = window.obj669_onTap_runningActionsCount - 1;
if (window.obj669_onTap_runningActionsCount < 0) {
	window.obj669_onTap_runningActionsCount = 0;
} else if (window.obj669_onTap_runningActionsCount == 0) {
	obj669_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_673(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj669_onTap_runningActionsCount = window.obj669_onTap_runningActionsCount - 1;
if (window.obj669_onTap_runningActionsCount < 0) {
	window.obj669_onTap_runningActionsCount = 0;
} else if (window.obj669_onTap_runningActionsCount == 0) {
	obj669_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj685
(function(){
	window.obj669_onTap_runningActionsCount = obj669_onTap_runningActionsCount + 1;

	var selector = "#obj685";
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
					window.obj669_onTap_runningActionsCount = window.obj669_onTap_runningActionsCount - 1;
if (window.obj669_onTap_runningActionsCount < 0) {
	window.obj669_onTap_runningActionsCount = 0;
} else if (window.obj669_onTap_runningActionsCount == 0) {
	obj669_onTap_actionGroup1();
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
				window.obj669_onTap_runningActionsCount = window.obj669_onTap_runningActionsCount - 1;
if (window.obj669_onTap_runningActionsCount < 0) {
	window.obj669_onTap_runningActionsCount = 0;
} else if (window.obj669_onTap_runningActionsCount == 0) {
	obj669_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2307 
stopMovie_671();
function stopMovie_671() {
	window.obj669_onTap_runningActionsCount = obj669_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2307")[0];
	myVideo.pause();
	window.obj669_onTap_runningActionsCount = window.obj669_onTap_runningActionsCount - 1;
if (window.obj669_onTap_runningActionsCount < 0) {
	window.obj669_onTap_runningActionsCount = 0;
} else if (window.obj669_onTap_runningActionsCount == 0) {
	obj669_onTap_actionGroup1();
}
}


















};
obj669_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj669_onTap_activeActionGroupIndex = -1;
		$("#obj669").trigger("obj669_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 669) {
				console.warn("de-queueing event obj669." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj669").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj669_onTap_activeActionGroupIndex = 1;
	























};
obj691_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj691_onTap_activeActionGroupIndex = -1;
		$("#obj691").trigger("obj691_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 691) {
				console.warn("de-queueing event obj691." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj691").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj691_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj667 
hide_693();
function hide_693() {
	var selector = "#obj667";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj691_onTap_runningActionsCount = obj691_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj691_onTap_runningActionsCount = window.obj691_onTap_runningActionsCount - 1;
if (window.obj691_onTap_runningActionsCount < 0) {
	window.obj691_onTap_runningActionsCount = 0;
} else if (window.obj691_onTap_runningActionsCount == 0) {
	obj691_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_693(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj691_onTap_runningActionsCount = window.obj691_onTap_runningActionsCount - 1;
if (window.obj691_onTap_runningActionsCount < 0) {
	window.obj691_onTap_runningActionsCount = 0;
} else if (window.obj691_onTap_runningActionsCount == 0) {
	obj691_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj691 
hide_694();
function hide_694() {
	var selector = "#obj691";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj691_onTap_runningActionsCount = obj691_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj691_onTap_runningActionsCount = window.obj691_onTap_runningActionsCount - 1;
if (window.obj691_onTap_runningActionsCount < 0) {
	window.obj691_onTap_runningActionsCount = 0;
} else if (window.obj691_onTap_runningActionsCount == 0) {
	obj691_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_694(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj691_onTap_runningActionsCount = window.obj691_onTap_runningActionsCount - 1;
if (window.obj691_onTap_runningActionsCount < 0) {
	window.obj691_onTap_runningActionsCount = 0;
} else if (window.obj691_onTap_runningActionsCount == 0) {
	obj691_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj667
(function(){
	window.obj691_onTap_runningActionsCount = obj691_onTap_runningActionsCount + 1;

	var selector = "#obj667";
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
					window.obj691_onTap_runningActionsCount = window.obj691_onTap_runningActionsCount - 1;
if (window.obj691_onTap_runningActionsCount < 0) {
	window.obj691_onTap_runningActionsCount = 0;
} else if (window.obj691_onTap_runningActionsCount == 0) {
	obj691_onTap_actionGroup1();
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
				window.obj691_onTap_runningActionsCount = window.obj691_onTap_runningActionsCount - 1;
if (window.obj691_onTap_runningActionsCount < 0) {
	window.obj691_onTap_runningActionsCount = 0;
} else if (window.obj691_onTap_runningActionsCount == 0) {
	obj691_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj691_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj691_onTap_activeActionGroupIndex = -1;
		$("#obj691").trigger("obj691_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 691) {
				console.warn("de-queueing event obj691." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj691").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj691_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj679
(function(){
	window.obj691_onTap_runningActionsCount = obj691_onTap_runningActionsCount + 1;

	var selector = "#obj679";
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
					window.obj691_onTap_runningActionsCount = window.obj691_onTap_runningActionsCount - 1;
if (window.obj691_onTap_runningActionsCount < 0) {
	window.obj691_onTap_runningActionsCount = 0;
} else if (window.obj691_onTap_runningActionsCount == 0) {
	obj691_onTap_actionGroup2();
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
				window.obj691_onTap_runningActionsCount = window.obj691_onTap_runningActionsCount - 1;
if (window.obj691_onTap_runningActionsCount < 0) {
	window.obj691_onTap_runningActionsCount = 0;
} else if (window.obj691_onTap_runningActionsCount == 0) {
	obj691_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj691_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj691_onTap_activeActionGroupIndex = -1;
		$("#obj691").trigger("obj691_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 691) {
				console.warn("de-queueing event obj691." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj691").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj691_onTap_activeActionGroupIndex = 2;
	























};
obj2274_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2274_onTap_activeActionGroupIndex = -1;
		$("#obj2274").trigger("obj2274_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2274) {
				console.warn("de-queueing event obj2274." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2274").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2274_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2276();
function goToPage_2276() {
	window.obj2274_onTap_runningActionsCount = obj2274_onTap_runningActionsCount + 1;
	$("#anchor33")[0].click();
	window.obj2274_onTap_runningActionsCount = window.obj2274_onTap_runningActionsCount - 1;
if (window.obj2274_onTap_runningActionsCount < 0) {
	window.obj2274_onTap_runningActionsCount = 0;
} else if (window.obj2274_onTap_runningActionsCount == 0) {
	obj2274_onTap_actionGroup1();
}
}






















};
obj2274_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2274_onTap_activeActionGroupIndex = -1;
		$("#obj2274").trigger("obj2274_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2274) {
				console.warn("de-queueing event obj2274." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2274").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2274_onTap_activeActionGroupIndex = 1;
	























};
obj653_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj653_onTap_activeActionGroupIndex = -1;
		$("#obj653").trigger("obj653_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 653) {
				console.warn("de-queueing event obj653." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj653").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj653_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_655();
function goToPage_655() {
	window.obj653_onTap_runningActionsCount = obj653_onTap_runningActionsCount + 1;
	$("#anchor34")[0].click();
	window.obj653_onTap_runningActionsCount = window.obj653_onTap_runningActionsCount - 1;
if (window.obj653_onTap_runningActionsCount < 0) {
	window.obj653_onTap_runningActionsCount = 0;
} else if (window.obj653_onTap_runningActionsCount == 0) {
	obj653_onTap_actionGroup1();
}
}






















};
obj653_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj653_onTap_activeActionGroupIndex = -1;
		$("#obj653").trigger("obj653_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 653) {
				console.warn("de-queueing event obj653." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj653").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj653_onTap_activeActionGroupIndex = 1;
	























};
obj679_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj679_onTap_activeActionGroupIndex = -1;
		$("#obj679").trigger("obj679_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 679) {
				console.warn("de-queueing event obj679." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj679").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj679_onTap_activeActionGroupIndex = 0;
	

















//	action: Noop
noop_681();
function noop_681() {
	window.obj679_onTap_runningActionsCount = obj679_onTap_runningActionsCount + 1;
	setTimeout(function() {
		window.obj679_onTap_runningActionsCount = window.obj679_onTap_runningActionsCount - 1;
if (window.obj679_onTap_runningActionsCount < 0) {
	window.obj679_onTap_runningActionsCount = 0;
} else if (window.obj679_onTap_runningActionsCount == 0) {
	obj679_onTap_actionGroup1();
}
	}, 1);
}





};
obj679_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj679_onTap_activeActionGroupIndex = -1;
		$("#obj679").trigger("obj679_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 679) {
				console.warn("de-queueing event obj679." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj679").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj679_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj679 
hide_683();
function hide_683() {
	var selector = "#obj679";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj679_onTap_runningActionsCount = obj679_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj679_onTap_runningActionsCount = window.obj679_onTap_runningActionsCount - 1;
if (window.obj679_onTap_runningActionsCount < 0) {
	window.obj679_onTap_runningActionsCount = 0;
} else if (window.obj679_onTap_runningActionsCount == 0) {
	obj679_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_683(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj679_onTap_runningActionsCount = window.obj679_onTap_runningActionsCount - 1;
if (window.obj679_onTap_runningActionsCount < 0) {
	window.obj679_onTap_runningActionsCount = 0;
} else if (window.obj679_onTap_runningActionsCount == 0) {
	obj679_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj667
(function(){
	window.obj679_onTap_runningActionsCount = obj679_onTap_runningActionsCount + 1;

	var selector = "#obj667";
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
					window.obj679_onTap_runningActionsCount = window.obj679_onTap_runningActionsCount - 1;
if (window.obj679_onTap_runningActionsCount < 0) {
	window.obj679_onTap_runningActionsCount = 0;
} else if (window.obj679_onTap_runningActionsCount == 0) {
	obj679_onTap_actionGroup2();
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
				window.obj679_onTap_runningActionsCount = window.obj679_onTap_runningActionsCount - 1;
if (window.obj679_onTap_runningActionsCount < 0) {
	window.obj679_onTap_runningActionsCount = 0;
} else if (window.obj679_onTap_runningActionsCount == 0) {
	obj679_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj679_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj679_onTap_activeActionGroupIndex = -1;
		$("#obj679").trigger("obj679_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 679) {
				console.warn("de-queueing event obj679." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj679").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj679_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj691
(function(){
	window.obj679_onTap_runningActionsCount = obj679_onTap_runningActionsCount + 1;

	var selector = "#obj691";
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
					window.obj679_onTap_runningActionsCount = window.obj679_onTap_runningActionsCount - 1;
if (window.obj679_onTap_runningActionsCount < 0) {
	window.obj679_onTap_runningActionsCount = 0;
} else if (window.obj679_onTap_runningActionsCount == 0) {
	obj679_onTap_actionGroup3();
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
				window.obj679_onTap_runningActionsCount = window.obj679_onTap_runningActionsCount - 1;
if (window.obj679_onTap_runningActionsCount < 0) {
	window.obj679_onTap_runningActionsCount = 0;
} else if (window.obj679_onTap_runningActionsCount == 0) {
	obj679_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj679_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj679_onTap_activeActionGroupIndex = -1;
		$("#obj679").trigger("obj679_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 679) {
				console.warn("de-queueing event obj679." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj679").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj679_onTap_activeActionGroupIndex = 3;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		





















































/*
 *
 *   obj662: Event Touch Down
 *
 */
$("#obj662").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj662_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj662_onTap is still running");
	return;
}
var obj662_onTap_runningActionsCount = 0;
var obj662_onTap_loopCount = 0;
obj662_onTap_actionGroup0();
});










/*
 *
 *   obj676: Event Touch Down
 *
 */
$("#obj676").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj676_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj676_onTap is still running");
	return;
}
var obj676_onTap_runningActionsCount = 0;
var obj676_onTap_loopCount = 0;
obj676_onTap_actionGroup0();
});




















/*
 *
 *   obj685: Event Touch Down
 *
 */
$("#obj685").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj685_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj685_onTap is still running");
	return;
}
var obj685_onTap_runningActionsCount = 0;
var obj685_onTap_loopCount = 0;
obj685_onTap_actionGroup0();
});










/*
 *
 *   obj669: Event Touch Down
 *
 */
$("#obj669").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj669_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj669_onTap is still running");
	return;
}
var obj669_onTap_runningActionsCount = 0;
var obj669_onTap_loopCount = 0;
obj669_onTap_actionGroup0();
});










/*
 *
 *   obj691: Event Touch Down
 *
 */
$("#obj691").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj691_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj691_onTap is still running");
	return;
}
var obj691_onTap_runningActionsCount = 0;
var obj691_onTap_loopCount = 0;
obj691_onTap_actionGroup0();
});










/*
 *
 *   obj2274: Event Touch Down
 *
 */
$("#obj2274").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2274_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2274_onTap is still running");
	return;
}
var obj2274_onTap_runningActionsCount = 0;
var obj2274_onTap_loopCount = 0;
obj2274_onTap_actionGroup0();
});










/*
 *
 *   obj653: Event Touch Down
 *
 */
$("#obj653").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj653_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj653_onTap is still running");
	return;
}
var obj653_onTap_runningActionsCount = 0;
var obj653_onTap_loopCount = 0;
obj653_onTap_actionGroup0();
});










/*
 *
 *   obj679: Event Touch Down
 *
 */
$("#obj679").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj679_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj679_onTap is still running");
	return;
}
var obj679_onTap_runningActionsCount = 0;
var obj679_onTap_loopCount = 0;
obj679_onTap_actionGroup0();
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
	
$("#obj954").trigger('SCEventShow');
$("#obj2256").trigger('SCEventShow');
$("#obj667").trigger('SCEventShow');
$("#obj651").trigger('SCEventShow');
$("#obj662").trigger('SCEventShow');
$("#obj676").trigger('SCEventShow');
$("#obj659").trigger('SCEventShow');
$("#obj685").trigger('SCEventShow');
$("#obj669").trigger('SCEventShow');
$("#obj691").trigger('SCEventShow');
$("#obj2274").trigger('SCEventShow');
$("#obj653").trigger('SCEventShow');
	
});