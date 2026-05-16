pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 1706;
pubcoder.page.title = pubcoder.page.title || "18";
pubcoder.page.number = pubcoder.page.number || 18;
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
var obj2231_onTap_activeActionGroupIndex = -1;
var obj2231_onTap_runningActionsCount = 0;
var obj2231_onTap_loopCount = 0;
var obj1747_onTap_activeActionGroupIndex = -1;
var obj1747_onTap_runningActionsCount = 0;
var obj1747_onTap_loopCount = 0;
var obj1744_onTap_activeActionGroupIndex = -1;
var obj1744_onTap_runningActionsCount = 0;
var obj1744_onTap_loopCount = 0;
var obj1735_onTap_activeActionGroupIndex = -1;
var obj1735_onTap_runningActionsCount = 0;
var obj1735_onTap_loopCount = 0;
var obj1728_onTap_activeActionGroupIndex = -1;
var obj1728_onTap_runningActionsCount = 0;
var obj1728_onTap_loopCount = 0;
var obj1725_onTap_activeActionGroupIndex = -1;
var obj1725_onTap_runningActionsCount = 0;
var obj1725_onTap_loopCount = 0;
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
		
obj2231_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2231_onTap_activeActionGroupIndex = -1;
		$("#obj2231").trigger("obj2231_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2231) {
				console.warn("de-queueing event obj2231." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2231").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2231_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2233();
function goToPage_2233() {
	window.obj2231_onTap_runningActionsCount = obj2231_onTap_runningActionsCount + 1;
	$("#anchor135")[0].click();
	window.obj2231_onTap_runningActionsCount = window.obj2231_onTap_runningActionsCount - 1;
if (window.obj2231_onTap_runningActionsCount < 0) {
	window.obj2231_onTap_runningActionsCount = 0;
} else if (window.obj2231_onTap_runningActionsCount == 0) {
	obj2231_onTap_actionGroup1();
}
}






















};
obj2231_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2231_onTap_activeActionGroupIndex = -1;
		$("#obj2231").trigger("obj2231_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2231) {
				console.warn("de-queueing event obj2231." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2231").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2231_onTap_activeActionGroupIndex = 1;
	























};
obj1747_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1747_onTap_activeActionGroupIndex = -1;
		$("#obj1747").trigger("obj1747_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1747) {
				console.warn("de-queueing event obj1747." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1747").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1747_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1749();
function goToPage_1749() {
	window.obj1747_onTap_runningActionsCount = obj1747_onTap_runningActionsCount + 1;
	$("#anchor136")[0].click();
	window.obj1747_onTap_runningActionsCount = window.obj1747_onTap_runningActionsCount - 1;
if (window.obj1747_onTap_runningActionsCount < 0) {
	window.obj1747_onTap_runningActionsCount = 0;
} else if (window.obj1747_onTap_runningActionsCount == 0) {
	obj1747_onTap_actionGroup1();
}
}






















};
obj1747_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1747_onTap_activeActionGroupIndex = -1;
		$("#obj1747").trigger("obj1747_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1747) {
				console.warn("de-queueing event obj1747." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1747").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1747_onTap_activeActionGroupIndex = 1;
	























};
obj1744_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1744_onTap_activeActionGroupIndex = -1;
		$("#obj1744").trigger("obj1744_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1744) {
				console.warn("de-queueing event obj1744." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1744").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1744_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1746();
function goToPage_1746() {
	window.obj1744_onTap_runningActionsCount = obj1744_onTap_runningActionsCount + 1;
	$("#anchor137")[0].click();
	window.obj1744_onTap_runningActionsCount = window.obj1744_onTap_runningActionsCount - 1;
if (window.obj1744_onTap_runningActionsCount < 0) {
	window.obj1744_onTap_runningActionsCount = 0;
} else if (window.obj1744_onTap_runningActionsCount == 0) {
	obj1744_onTap_actionGroup1();
}
}






















};
obj1744_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1744_onTap_activeActionGroupIndex = -1;
		$("#obj1744").trigger("obj1744_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1744) {
				console.warn("de-queueing event obj1744." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1744").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1744_onTap_activeActionGroupIndex = 1;
	























};
obj1735_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1735_onTap_activeActionGroupIndex = -1;
		$("#obj1735").trigger("obj1735_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1735) {
				console.warn("de-queueing event obj1735." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1735").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1735_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj3295
(function(){
	window.obj1735_onTap_runningActionsCount = obj1735_onTap_runningActionsCount + 1;

	var selector = "#obj3295";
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
					window.obj1735_onTap_runningActionsCount = window.obj1735_onTap_runningActionsCount - 1;
if (window.obj1735_onTap_runningActionsCount < 0) {
	window.obj1735_onTap_runningActionsCount = 0;
} else if (window.obj1735_onTap_runningActionsCount == 0) {
	obj1735_onTap_actionGroup1();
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
				window.obj1735_onTap_runningActionsCount = window.obj1735_onTap_runningActionsCount - 1;
if (window.obj1735_onTap_runningActionsCount < 0) {
	window.obj1735_onTap_runningActionsCount = 0;
} else if (window.obj1735_onTap_runningActionsCount == 0) {
	obj1735_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1735_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1735_onTap_activeActionGroupIndex = -1;
		$("#obj1735").trigger("obj1735_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1735) {
				console.warn("de-queueing event obj1735." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1735").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1735_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj3295 
playMovie_1738();
function playMovie_1738() {
	window.obj1735_onTap_runningActionsCount = obj1735_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3295")[0];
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
		    window.obj1735_onTap_runningActionsCount = window.obj1735_onTap_runningActionsCount - 1;
if (window.obj1735_onTap_runningActionsCount < 0) {
	window.obj1735_onTap_runningActionsCount = 0;
} else if (window.obj1735_onTap_runningActionsCount == 0) {
	obj1735_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1735_onTap_runningActionsCount = window.obj1735_onTap_runningActionsCount - 1;
if (window.obj1735_onTap_runningActionsCount < 0) {
	window.obj1735_onTap_runningActionsCount = 0;
} else if (window.obj1735_onTap_runningActionsCount == 0) {
	obj1735_onTap_actionGroup2();
}
	}
}



















};
obj1735_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1735_onTap_activeActionGroupIndex = -1;
		$("#obj1735").trigger("obj1735_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1735) {
				console.warn("de-queueing event obj1735." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1735").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1735_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1735 
hide_1739();
function hide_1739() {
	var selector = "#obj1735";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1735_onTap_runningActionsCount = obj1735_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1735_onTap_runningActionsCount = window.obj1735_onTap_runningActionsCount - 1;
if (window.obj1735_onTap_runningActionsCount < 0) {
	window.obj1735_onTap_runningActionsCount = 0;
} else if (window.obj1735_onTap_runningActionsCount == 0) {
	obj1735_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1739(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1735_onTap_runningActionsCount = window.obj1735_onTap_runningActionsCount - 1;
if (window.obj1735_onTap_runningActionsCount < 0) {
	window.obj1735_onTap_runningActionsCount = 0;
} else if (window.obj1735_onTap_runningActionsCount == 0) {
	obj1735_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1735_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1735_onTap_activeActionGroupIndex = -1;
		$("#obj1735").trigger("obj1735_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1735) {
				console.warn("de-queueing event obj1735." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1735").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1735_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1728
(function(){
	window.obj1735_onTap_runningActionsCount = obj1735_onTap_runningActionsCount + 1;

	var selector = "#obj1728";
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
					window.obj1735_onTap_runningActionsCount = window.obj1735_onTap_runningActionsCount - 1;
if (window.obj1735_onTap_runningActionsCount < 0) {
	window.obj1735_onTap_runningActionsCount = 0;
} else if (window.obj1735_onTap_runningActionsCount == 0) {
	obj1735_onTap_actionGroup4();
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
				window.obj1735_onTap_runningActionsCount = window.obj1735_onTap_runningActionsCount - 1;
if (window.obj1735_onTap_runningActionsCount < 0) {
	window.obj1735_onTap_runningActionsCount = 0;
} else if (window.obj1735_onTap_runningActionsCount == 0) {
	obj1735_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1735_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1735_onTap_activeActionGroupIndex = -1;
		$("#obj1735").trigger("obj1735_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1735) {
				console.warn("de-queueing event obj1735." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1735").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1735_onTap_activeActionGroupIndex = 4;
	























};
obj1728_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1728_onTap_activeActionGroupIndex = -1;
		$("#obj1728").trigger("obj1728_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1728) {
				console.warn("de-queueing event obj1728." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1728").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1728_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3295 
hide_1731();
function hide_1731() {
	var selector = "#obj3295";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1728_onTap_runningActionsCount = obj1728_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1728_onTap_runningActionsCount = window.obj1728_onTap_runningActionsCount - 1;
if (window.obj1728_onTap_runningActionsCount < 0) {
	window.obj1728_onTap_runningActionsCount = 0;
} else if (window.obj1728_onTap_runningActionsCount == 0) {
	obj1728_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1731(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1728_onTap_runningActionsCount = window.obj1728_onTap_runningActionsCount - 1;
if (window.obj1728_onTap_runningActionsCount < 0) {
	window.obj1728_onTap_runningActionsCount = 0;
} else if (window.obj1728_onTap_runningActionsCount == 0) {
	obj1728_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1728 
hide_1732();
function hide_1732() {
	var selector = "#obj1728";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1728_onTap_runningActionsCount = obj1728_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1728_onTap_runningActionsCount = window.obj1728_onTap_runningActionsCount - 1;
if (window.obj1728_onTap_runningActionsCount < 0) {
	window.obj1728_onTap_runningActionsCount = 0;
} else if (window.obj1728_onTap_runningActionsCount == 0) {
	obj1728_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1732(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1728_onTap_runningActionsCount = window.obj1728_onTap_runningActionsCount - 1;
if (window.obj1728_onTap_runningActionsCount < 0) {
	window.obj1728_onTap_runningActionsCount = 0;
} else if (window.obj1728_onTap_runningActionsCount == 0) {
	obj1728_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1735
(function(){
	window.obj1728_onTap_runningActionsCount = obj1728_onTap_runningActionsCount + 1;

	var selector = "#obj1735";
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
					window.obj1728_onTap_runningActionsCount = window.obj1728_onTap_runningActionsCount - 1;
if (window.obj1728_onTap_runningActionsCount < 0) {
	window.obj1728_onTap_runningActionsCount = 0;
} else if (window.obj1728_onTap_runningActionsCount == 0) {
	obj1728_onTap_actionGroup1();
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
				window.obj1728_onTap_runningActionsCount = window.obj1728_onTap_runningActionsCount - 1;
if (window.obj1728_onTap_runningActionsCount < 0) {
	window.obj1728_onTap_runningActionsCount = 0;
} else if (window.obj1728_onTap_runningActionsCount == 0) {
	obj1728_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj3295 
stopMovie_1730();
function stopMovie_1730() {
	window.obj1728_onTap_runningActionsCount = obj1728_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3295")[0];
	myVideo.pause();
	window.obj1728_onTap_runningActionsCount = window.obj1728_onTap_runningActionsCount - 1;
if (window.obj1728_onTap_runningActionsCount < 0) {
	window.obj1728_onTap_runningActionsCount = 0;
} else if (window.obj1728_onTap_runningActionsCount == 0) {
	obj1728_onTap_actionGroup1();
}
}


















};
obj1728_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1728_onTap_activeActionGroupIndex = -1;
		$("#obj1728").trigger("obj1728_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1728) {
				console.warn("de-queueing event obj1728." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1728").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1728_onTap_activeActionGroupIndex = 1;
	























};
obj1725_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1725_onTap_activeActionGroupIndex = -1;
		$("#obj1725").trigger("obj1725_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1725) {
				console.warn("de-queueing event obj1725." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1725").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1725_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1727();
function goToPage_1727() {
	window.obj1725_onTap_runningActionsCount = obj1725_onTap_runningActionsCount + 1;
	$("#anchor138")[0].click();
	window.obj1725_onTap_runningActionsCount = window.obj1725_onTap_runningActionsCount - 1;
if (window.obj1725_onTap_runningActionsCount < 0) {
	window.obj1725_onTap_runningActionsCount = 0;
} else if (window.obj1725_onTap_runningActionsCount == 0) {
	obj1725_onTap_actionGroup1();
}
}






















};
obj1725_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1725_onTap_activeActionGroupIndex = -1;
		$("#obj1725").trigger("obj1725_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1725) {
				console.warn("de-queueing event obj1725." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1725").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1725_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

































/*
 *
 *   obj2231: Event Touch Down
 *
 */
$("#obj2231").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2231_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2231_onTap is still running");
	return;
}
var obj2231_onTap_runningActionsCount = 0;
var obj2231_onTap_loopCount = 0;
obj2231_onTap_actionGroup0();
});




















/*
 *
 *   obj1747: Event Touch Down
 *
 */
$("#obj1747").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1747_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1747_onTap is still running");
	return;
}
var obj1747_onTap_runningActionsCount = 0;
var obj1747_onTap_loopCount = 0;
obj1747_onTap_actionGroup0();
});










/*
 *
 *   obj1744: Event Touch Down
 *
 */
$("#obj1744").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1744_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1744_onTap is still running");
	return;
}
var obj1744_onTap_runningActionsCount = 0;
var obj1744_onTap_loopCount = 0;
obj1744_onTap_actionGroup0();
});










/*
 *
 *   obj1735: Event Touch Down
 *
 */
$("#obj1735").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1735_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1735_onTap is still running");
	return;
}
var obj1735_onTap_runningActionsCount = 0;
var obj1735_onTap_loopCount = 0;
obj1735_onTap_actionGroup0();
});










/*
 *
 *   obj1728: Event Touch Down
 *
 */
$("#obj1728").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1728_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1728_onTap is still running");
	return;
}
var obj1728_onTap_runningActionsCount = 0;
var obj1728_onTap_loopCount = 0;
obj1728_onTap_actionGroup0();
});




















/*
 *
 *   obj1725: Event Touch Down
 *
 */
$("#obj1725").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1725_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1725_onTap is still running");
	return;
}
var obj1725_onTap_runningActionsCount = 0;
var obj1725_onTap_loopCount = 0;
obj1725_onTap_actionGroup0();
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
	
$("#obj1842").trigger('SCEventShow');
$("#obj1750").trigger('SCEventShow');
$("#obj2231").trigger('SCEventShow');
$("#obj1723").trigger('SCEventShow');
$("#obj1747").trigger('SCEventShow');
$("#obj1744").trigger('SCEventShow');
$("#obj1735").trigger('SCEventShow');
$("#obj1741").trigger('SCEventShow');
$("#obj1725").trigger('SCEventShow');
	
});