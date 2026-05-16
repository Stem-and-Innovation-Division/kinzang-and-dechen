pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 1658;
pubcoder.page.title = pubcoder.page.title || "16";
pubcoder.page.number = pubcoder.page.number || 16;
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
var obj2225_onTap_activeActionGroupIndex = -1;
var obj2225_onTap_runningActionsCount = 0;
var obj2225_onTap_loopCount = 0;
var obj1699_onTap_activeActionGroupIndex = -1;
var obj1699_onTap_runningActionsCount = 0;
var obj1699_onTap_loopCount = 0;
var obj1696_onTap_activeActionGroupIndex = -1;
var obj1696_onTap_runningActionsCount = 0;
var obj1696_onTap_loopCount = 0;
var obj1687_onTap_activeActionGroupIndex = -1;
var obj1687_onTap_runningActionsCount = 0;
var obj1687_onTap_loopCount = 0;
var obj1680_onTap_activeActionGroupIndex = -1;
var obj1680_onTap_runningActionsCount = 0;
var obj1680_onTap_loopCount = 0;
var obj1677_onTap_activeActionGroupIndex = -1;
var obj1677_onTap_runningActionsCount = 0;
var obj1677_onTap_loopCount = 0;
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
		
obj2225_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2225_onTap_activeActionGroupIndex = -1;
		$("#obj2225").trigger("obj2225_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2225) {
				console.warn("de-queueing event obj2225." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2225").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2225_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2227();
function goToPage_2227() {
	window.obj2225_onTap_runningActionsCount = obj2225_onTap_runningActionsCount + 1;
	$("#anchor121")[0].click();
	window.obj2225_onTap_runningActionsCount = window.obj2225_onTap_runningActionsCount - 1;
if (window.obj2225_onTap_runningActionsCount < 0) {
	window.obj2225_onTap_runningActionsCount = 0;
} else if (window.obj2225_onTap_runningActionsCount == 0) {
	obj2225_onTap_actionGroup1();
}
}






















};
obj2225_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2225_onTap_activeActionGroupIndex = -1;
		$("#obj2225").trigger("obj2225_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2225) {
				console.warn("de-queueing event obj2225." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2225").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2225_onTap_activeActionGroupIndex = 1;
	























};
obj1699_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1699_onTap_activeActionGroupIndex = -1;
		$("#obj1699").trigger("obj1699_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1699) {
				console.warn("de-queueing event obj1699." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1699").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1699_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1701();
function goToPage_1701() {
	window.obj1699_onTap_runningActionsCount = obj1699_onTap_runningActionsCount + 1;
	$("#anchor122")[0].click();
	window.obj1699_onTap_runningActionsCount = window.obj1699_onTap_runningActionsCount - 1;
if (window.obj1699_onTap_runningActionsCount < 0) {
	window.obj1699_onTap_runningActionsCount = 0;
} else if (window.obj1699_onTap_runningActionsCount == 0) {
	obj1699_onTap_actionGroup1();
}
}






















};
obj1699_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1699_onTap_activeActionGroupIndex = -1;
		$("#obj1699").trigger("obj1699_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1699) {
				console.warn("de-queueing event obj1699." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1699").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1699_onTap_activeActionGroupIndex = 1;
	























};
obj1696_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1696_onTap_activeActionGroupIndex = -1;
		$("#obj1696").trigger("obj1696_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1696) {
				console.warn("de-queueing event obj1696." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1696").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1696_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1698();
function goToPage_1698() {
	window.obj1696_onTap_runningActionsCount = obj1696_onTap_runningActionsCount + 1;
	$("#anchor123")[0].click();
	window.obj1696_onTap_runningActionsCount = window.obj1696_onTap_runningActionsCount - 1;
if (window.obj1696_onTap_runningActionsCount < 0) {
	window.obj1696_onTap_runningActionsCount = 0;
} else if (window.obj1696_onTap_runningActionsCount == 0) {
	obj1696_onTap_actionGroup1();
}
}






















};
obj1696_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1696_onTap_activeActionGroupIndex = -1;
		$("#obj1696").trigger("obj1696_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1696) {
				console.warn("de-queueing event obj1696." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1696").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1696_onTap_activeActionGroupIndex = 1;
	























};
obj1687_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1687_onTap_activeActionGroupIndex = -1;
		$("#obj1687").trigger("obj1687_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1687) {
				console.warn("de-queueing event obj1687." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1687").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1687_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj3289
(function(){
	window.obj1687_onTap_runningActionsCount = obj1687_onTap_runningActionsCount + 1;

	var selector = "#obj3289";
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
					window.obj1687_onTap_runningActionsCount = window.obj1687_onTap_runningActionsCount - 1;
if (window.obj1687_onTap_runningActionsCount < 0) {
	window.obj1687_onTap_runningActionsCount = 0;
} else if (window.obj1687_onTap_runningActionsCount == 0) {
	obj1687_onTap_actionGroup1();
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
				window.obj1687_onTap_runningActionsCount = window.obj1687_onTap_runningActionsCount - 1;
if (window.obj1687_onTap_runningActionsCount < 0) {
	window.obj1687_onTap_runningActionsCount = 0;
} else if (window.obj1687_onTap_runningActionsCount == 0) {
	obj1687_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1687_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1687_onTap_activeActionGroupIndex = -1;
		$("#obj1687").trigger("obj1687_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1687) {
				console.warn("de-queueing event obj1687." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1687").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1687_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj3289 
playMovie_1690();
function playMovie_1690() {
	window.obj1687_onTap_runningActionsCount = obj1687_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3289")[0];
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
		    window.obj1687_onTap_runningActionsCount = window.obj1687_onTap_runningActionsCount - 1;
if (window.obj1687_onTap_runningActionsCount < 0) {
	window.obj1687_onTap_runningActionsCount = 0;
} else if (window.obj1687_onTap_runningActionsCount == 0) {
	obj1687_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1687_onTap_runningActionsCount = window.obj1687_onTap_runningActionsCount - 1;
if (window.obj1687_onTap_runningActionsCount < 0) {
	window.obj1687_onTap_runningActionsCount = 0;
} else if (window.obj1687_onTap_runningActionsCount == 0) {
	obj1687_onTap_actionGroup2();
}
	}
}



















};
obj1687_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1687_onTap_activeActionGroupIndex = -1;
		$("#obj1687").trigger("obj1687_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1687) {
				console.warn("de-queueing event obj1687." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1687").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1687_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1687 
hide_1691();
function hide_1691() {
	var selector = "#obj1687";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1687_onTap_runningActionsCount = obj1687_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1687_onTap_runningActionsCount = window.obj1687_onTap_runningActionsCount - 1;
if (window.obj1687_onTap_runningActionsCount < 0) {
	window.obj1687_onTap_runningActionsCount = 0;
} else if (window.obj1687_onTap_runningActionsCount == 0) {
	obj1687_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1691(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1687_onTap_runningActionsCount = window.obj1687_onTap_runningActionsCount - 1;
if (window.obj1687_onTap_runningActionsCount < 0) {
	window.obj1687_onTap_runningActionsCount = 0;
} else if (window.obj1687_onTap_runningActionsCount == 0) {
	obj1687_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1687_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1687_onTap_activeActionGroupIndex = -1;
		$("#obj1687").trigger("obj1687_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1687) {
				console.warn("de-queueing event obj1687." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1687").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1687_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1680
(function(){
	window.obj1687_onTap_runningActionsCount = obj1687_onTap_runningActionsCount + 1;

	var selector = "#obj1680";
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
					window.obj1687_onTap_runningActionsCount = window.obj1687_onTap_runningActionsCount - 1;
if (window.obj1687_onTap_runningActionsCount < 0) {
	window.obj1687_onTap_runningActionsCount = 0;
} else if (window.obj1687_onTap_runningActionsCount == 0) {
	obj1687_onTap_actionGroup4();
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
				window.obj1687_onTap_runningActionsCount = window.obj1687_onTap_runningActionsCount - 1;
if (window.obj1687_onTap_runningActionsCount < 0) {
	window.obj1687_onTap_runningActionsCount = 0;
} else if (window.obj1687_onTap_runningActionsCount == 0) {
	obj1687_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1687_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1687_onTap_activeActionGroupIndex = -1;
		$("#obj1687").trigger("obj1687_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1687) {
				console.warn("de-queueing event obj1687." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1687").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1687_onTap_activeActionGroupIndex = 4;
	























};
obj1680_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1680_onTap_activeActionGroupIndex = -1;
		$("#obj1680").trigger("obj1680_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1680) {
				console.warn("de-queueing event obj1680." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1680").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1680_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3289 
hide_1683();
function hide_1683() {
	var selector = "#obj3289";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1680_onTap_runningActionsCount = obj1680_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1680_onTap_runningActionsCount = window.obj1680_onTap_runningActionsCount - 1;
if (window.obj1680_onTap_runningActionsCount < 0) {
	window.obj1680_onTap_runningActionsCount = 0;
} else if (window.obj1680_onTap_runningActionsCount == 0) {
	obj1680_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1683(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1680_onTap_runningActionsCount = window.obj1680_onTap_runningActionsCount - 1;
if (window.obj1680_onTap_runningActionsCount < 0) {
	window.obj1680_onTap_runningActionsCount = 0;
} else if (window.obj1680_onTap_runningActionsCount == 0) {
	obj1680_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1680 
hide_1684();
function hide_1684() {
	var selector = "#obj1680";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1680_onTap_runningActionsCount = obj1680_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1680_onTap_runningActionsCount = window.obj1680_onTap_runningActionsCount - 1;
if (window.obj1680_onTap_runningActionsCount < 0) {
	window.obj1680_onTap_runningActionsCount = 0;
} else if (window.obj1680_onTap_runningActionsCount == 0) {
	obj1680_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1684(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1680_onTap_runningActionsCount = window.obj1680_onTap_runningActionsCount - 1;
if (window.obj1680_onTap_runningActionsCount < 0) {
	window.obj1680_onTap_runningActionsCount = 0;
} else if (window.obj1680_onTap_runningActionsCount == 0) {
	obj1680_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1687
(function(){
	window.obj1680_onTap_runningActionsCount = obj1680_onTap_runningActionsCount + 1;

	var selector = "#obj1687";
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
					window.obj1680_onTap_runningActionsCount = window.obj1680_onTap_runningActionsCount - 1;
if (window.obj1680_onTap_runningActionsCount < 0) {
	window.obj1680_onTap_runningActionsCount = 0;
} else if (window.obj1680_onTap_runningActionsCount == 0) {
	obj1680_onTap_actionGroup1();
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
				window.obj1680_onTap_runningActionsCount = window.obj1680_onTap_runningActionsCount - 1;
if (window.obj1680_onTap_runningActionsCount < 0) {
	window.obj1680_onTap_runningActionsCount = 0;
} else if (window.obj1680_onTap_runningActionsCount == 0) {
	obj1680_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj3289 
stopMovie_1682();
function stopMovie_1682() {
	window.obj1680_onTap_runningActionsCount = obj1680_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3289")[0];
	myVideo.pause();
	window.obj1680_onTap_runningActionsCount = window.obj1680_onTap_runningActionsCount - 1;
if (window.obj1680_onTap_runningActionsCount < 0) {
	window.obj1680_onTap_runningActionsCount = 0;
} else if (window.obj1680_onTap_runningActionsCount == 0) {
	obj1680_onTap_actionGroup1();
}
}


















};
obj1680_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1680_onTap_activeActionGroupIndex = -1;
		$("#obj1680").trigger("obj1680_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1680) {
				console.warn("de-queueing event obj1680." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1680").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1680_onTap_activeActionGroupIndex = 1;
	























};
obj1677_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1677_onTap_activeActionGroupIndex = -1;
		$("#obj1677").trigger("obj1677_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1677) {
				console.warn("de-queueing event obj1677." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1677").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1677_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1679();
function goToPage_1679() {
	window.obj1677_onTap_runningActionsCount = obj1677_onTap_runningActionsCount + 1;
	$("#anchor124")[0].click();
	window.obj1677_onTap_runningActionsCount = window.obj1677_onTap_runningActionsCount - 1;
if (window.obj1677_onTap_runningActionsCount < 0) {
	window.obj1677_onTap_runningActionsCount = 0;
} else if (window.obj1677_onTap_runningActionsCount == 0) {
	obj1677_onTap_actionGroup1();
}
}






















};
obj1677_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1677_onTap_activeActionGroupIndex = -1;
		$("#obj1677").trigger("obj1677_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1677) {
				console.warn("de-queueing event obj1677." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1677").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1677_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

































/*
 *
 *   obj2225: Event Touch Down
 *
 */
$("#obj2225").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2225_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2225_onTap is still running");
	return;
}
var obj2225_onTap_runningActionsCount = 0;
var obj2225_onTap_loopCount = 0;
obj2225_onTap_actionGroup0();
});




















/*
 *
 *   obj1699: Event Touch Down
 *
 */
$("#obj1699").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1699_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1699_onTap is still running");
	return;
}
var obj1699_onTap_runningActionsCount = 0;
var obj1699_onTap_loopCount = 0;
obj1699_onTap_actionGroup0();
});










/*
 *
 *   obj1696: Event Touch Down
 *
 */
$("#obj1696").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1696_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1696_onTap is still running");
	return;
}
var obj1696_onTap_runningActionsCount = 0;
var obj1696_onTap_loopCount = 0;
obj1696_onTap_actionGroup0();
});










/*
 *
 *   obj1687: Event Touch Down
 *
 */
$("#obj1687").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1687_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1687_onTap is still running");
	return;
}
var obj1687_onTap_runningActionsCount = 0;
var obj1687_onTap_loopCount = 0;
obj1687_onTap_actionGroup0();
});










/*
 *
 *   obj1680: Event Touch Down
 *
 */
$("#obj1680").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1680_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1680_onTap is still running");
	return;
}
var obj1680_onTap_runningActionsCount = 0;
var obj1680_onTap_loopCount = 0;
obj1680_onTap_actionGroup0();
});




















/*
 *
 *   obj1677: Event Touch Down
 *
 */
$("#obj1677").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1677_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1677_onTap is still running");
	return;
}
var obj1677_onTap_runningActionsCount = 0;
var obj1677_onTap_loopCount = 0;
obj1677_onTap_actionGroup0();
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
	
$("#obj1702").trigger('SCEventShow');
$("#obj1832").trigger('SCEventShow');
$("#obj2225").trigger('SCEventShow');
$("#obj1675").trigger('SCEventShow');
$("#obj1699").trigger('SCEventShow');
$("#obj1696").trigger('SCEventShow');
$("#obj1687").trigger('SCEventShow');
$("#obj1693").trigger('SCEventShow');
$("#obj1677").trigger('SCEventShow');
	
});