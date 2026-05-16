pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 1604;
pubcoder.page.title = pubcoder.page.title || "14";
pubcoder.page.number = pubcoder.page.number || 14;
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
var obj2219_onTap_activeActionGroupIndex = -1;
var obj2219_onTap_runningActionsCount = 0;
var obj2219_onTap_loopCount = 0;
var obj1645_onTap_activeActionGroupIndex = -1;
var obj1645_onTap_runningActionsCount = 0;
var obj1645_onTap_loopCount = 0;
var obj1642_onTap_activeActionGroupIndex = -1;
var obj1642_onTap_runningActionsCount = 0;
var obj1642_onTap_loopCount = 0;
var obj1633_onTap_activeActionGroupIndex = -1;
var obj1633_onTap_runningActionsCount = 0;
var obj1633_onTap_loopCount = 0;
var obj1626_onTap_activeActionGroupIndex = -1;
var obj1626_onTap_runningActionsCount = 0;
var obj1626_onTap_loopCount = 0;
var obj1623_onTap_activeActionGroupIndex = -1;
var obj1623_onTap_runningActionsCount = 0;
var obj1623_onTap_loopCount = 0;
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
		
obj2219_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2219_onTap_activeActionGroupIndex = -1;
		$("#obj2219").trigger("obj2219_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2219) {
				console.warn("de-queueing event obj2219." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2219").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2219_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2221();
function goToPage_2221() {
	window.obj2219_onTap_runningActionsCount = obj2219_onTap_runningActionsCount + 1;
	$("#anchor107")[0].click();
	window.obj2219_onTap_runningActionsCount = window.obj2219_onTap_runningActionsCount - 1;
if (window.obj2219_onTap_runningActionsCount < 0) {
	window.obj2219_onTap_runningActionsCount = 0;
} else if (window.obj2219_onTap_runningActionsCount == 0) {
	obj2219_onTap_actionGroup1();
}
}






















};
obj2219_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2219_onTap_activeActionGroupIndex = -1;
		$("#obj2219").trigger("obj2219_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2219) {
				console.warn("de-queueing event obj2219." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2219").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2219_onTap_activeActionGroupIndex = 1;
	























};
obj1645_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1645_onTap_activeActionGroupIndex = -1;
		$("#obj1645").trigger("obj1645_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1645) {
				console.warn("de-queueing event obj1645." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1645").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1645_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1647();
function goToPage_1647() {
	window.obj1645_onTap_runningActionsCount = obj1645_onTap_runningActionsCount + 1;
	$("#anchor108")[0].click();
	window.obj1645_onTap_runningActionsCount = window.obj1645_onTap_runningActionsCount - 1;
if (window.obj1645_onTap_runningActionsCount < 0) {
	window.obj1645_onTap_runningActionsCount = 0;
} else if (window.obj1645_onTap_runningActionsCount == 0) {
	obj1645_onTap_actionGroup1();
}
}






















};
obj1645_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1645_onTap_activeActionGroupIndex = -1;
		$("#obj1645").trigger("obj1645_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1645) {
				console.warn("de-queueing event obj1645." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1645").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1645_onTap_activeActionGroupIndex = 1;
	























};
obj1642_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1642_onTap_activeActionGroupIndex = -1;
		$("#obj1642").trigger("obj1642_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1642) {
				console.warn("de-queueing event obj1642." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1642").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1642_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1644();
function goToPage_1644() {
	window.obj1642_onTap_runningActionsCount = obj1642_onTap_runningActionsCount + 1;
	$("#anchor109")[0].click();
	window.obj1642_onTap_runningActionsCount = window.obj1642_onTap_runningActionsCount - 1;
if (window.obj1642_onTap_runningActionsCount < 0) {
	window.obj1642_onTap_runningActionsCount = 0;
} else if (window.obj1642_onTap_runningActionsCount == 0) {
	obj1642_onTap_actionGroup1();
}
}






















};
obj1642_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1642_onTap_activeActionGroupIndex = -1;
		$("#obj1642").trigger("obj1642_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1642) {
				console.warn("de-queueing event obj1642." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1642").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1642_onTap_activeActionGroupIndex = 1;
	























};
obj1633_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1633_onTap_activeActionGroupIndex = -1;
		$("#obj1633").trigger("obj1633_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1633) {
				console.warn("de-queueing event obj1633." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1633").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1633_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj3283
(function(){
	window.obj1633_onTap_runningActionsCount = obj1633_onTap_runningActionsCount + 1;

	var selector = "#obj3283";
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
					window.obj1633_onTap_runningActionsCount = window.obj1633_onTap_runningActionsCount - 1;
if (window.obj1633_onTap_runningActionsCount < 0) {
	window.obj1633_onTap_runningActionsCount = 0;
} else if (window.obj1633_onTap_runningActionsCount == 0) {
	obj1633_onTap_actionGroup1();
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
				window.obj1633_onTap_runningActionsCount = window.obj1633_onTap_runningActionsCount - 1;
if (window.obj1633_onTap_runningActionsCount < 0) {
	window.obj1633_onTap_runningActionsCount = 0;
} else if (window.obj1633_onTap_runningActionsCount == 0) {
	obj1633_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1633_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1633_onTap_activeActionGroupIndex = -1;
		$("#obj1633").trigger("obj1633_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1633) {
				console.warn("de-queueing event obj1633." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1633").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1633_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj3283 
playMovie_1636();
function playMovie_1636() {
	window.obj1633_onTap_runningActionsCount = obj1633_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3283")[0];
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
		    window.obj1633_onTap_runningActionsCount = window.obj1633_onTap_runningActionsCount - 1;
if (window.obj1633_onTap_runningActionsCount < 0) {
	window.obj1633_onTap_runningActionsCount = 0;
} else if (window.obj1633_onTap_runningActionsCount == 0) {
	obj1633_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1633_onTap_runningActionsCount = window.obj1633_onTap_runningActionsCount - 1;
if (window.obj1633_onTap_runningActionsCount < 0) {
	window.obj1633_onTap_runningActionsCount = 0;
} else if (window.obj1633_onTap_runningActionsCount == 0) {
	obj1633_onTap_actionGroup2();
}
	}
}



















};
obj1633_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1633_onTap_activeActionGroupIndex = -1;
		$("#obj1633").trigger("obj1633_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1633) {
				console.warn("de-queueing event obj1633." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1633").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1633_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1633 
hide_1637();
function hide_1637() {
	var selector = "#obj1633";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1633_onTap_runningActionsCount = obj1633_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1633_onTap_runningActionsCount = window.obj1633_onTap_runningActionsCount - 1;
if (window.obj1633_onTap_runningActionsCount < 0) {
	window.obj1633_onTap_runningActionsCount = 0;
} else if (window.obj1633_onTap_runningActionsCount == 0) {
	obj1633_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1637(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1633_onTap_runningActionsCount = window.obj1633_onTap_runningActionsCount - 1;
if (window.obj1633_onTap_runningActionsCount < 0) {
	window.obj1633_onTap_runningActionsCount = 0;
} else if (window.obj1633_onTap_runningActionsCount == 0) {
	obj1633_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1633_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1633_onTap_activeActionGroupIndex = -1;
		$("#obj1633").trigger("obj1633_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1633) {
				console.warn("de-queueing event obj1633." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1633").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1633_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1626
(function(){
	window.obj1633_onTap_runningActionsCount = obj1633_onTap_runningActionsCount + 1;

	var selector = "#obj1626";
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
					window.obj1633_onTap_runningActionsCount = window.obj1633_onTap_runningActionsCount - 1;
if (window.obj1633_onTap_runningActionsCount < 0) {
	window.obj1633_onTap_runningActionsCount = 0;
} else if (window.obj1633_onTap_runningActionsCount == 0) {
	obj1633_onTap_actionGroup4();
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
				window.obj1633_onTap_runningActionsCount = window.obj1633_onTap_runningActionsCount - 1;
if (window.obj1633_onTap_runningActionsCount < 0) {
	window.obj1633_onTap_runningActionsCount = 0;
} else if (window.obj1633_onTap_runningActionsCount == 0) {
	obj1633_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1633_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1633_onTap_activeActionGroupIndex = -1;
		$("#obj1633").trigger("obj1633_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1633) {
				console.warn("de-queueing event obj1633." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1633").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1633_onTap_activeActionGroupIndex = 4;
	























};
obj1626_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1626_onTap_activeActionGroupIndex = -1;
		$("#obj1626").trigger("obj1626_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1626) {
				console.warn("de-queueing event obj1626." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1626").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1626_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3283 
hide_1629();
function hide_1629() {
	var selector = "#obj3283";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1626_onTap_runningActionsCount = obj1626_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1626_onTap_runningActionsCount = window.obj1626_onTap_runningActionsCount - 1;
if (window.obj1626_onTap_runningActionsCount < 0) {
	window.obj1626_onTap_runningActionsCount = 0;
} else if (window.obj1626_onTap_runningActionsCount == 0) {
	obj1626_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1629(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1626_onTap_runningActionsCount = window.obj1626_onTap_runningActionsCount - 1;
if (window.obj1626_onTap_runningActionsCount < 0) {
	window.obj1626_onTap_runningActionsCount = 0;
} else if (window.obj1626_onTap_runningActionsCount == 0) {
	obj1626_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1626 
hide_1630();
function hide_1630() {
	var selector = "#obj1626";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1626_onTap_runningActionsCount = obj1626_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1626_onTap_runningActionsCount = window.obj1626_onTap_runningActionsCount - 1;
if (window.obj1626_onTap_runningActionsCount < 0) {
	window.obj1626_onTap_runningActionsCount = 0;
} else if (window.obj1626_onTap_runningActionsCount == 0) {
	obj1626_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1630(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1626_onTap_runningActionsCount = window.obj1626_onTap_runningActionsCount - 1;
if (window.obj1626_onTap_runningActionsCount < 0) {
	window.obj1626_onTap_runningActionsCount = 0;
} else if (window.obj1626_onTap_runningActionsCount == 0) {
	obj1626_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1633
(function(){
	window.obj1626_onTap_runningActionsCount = obj1626_onTap_runningActionsCount + 1;

	var selector = "#obj1633";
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
					window.obj1626_onTap_runningActionsCount = window.obj1626_onTap_runningActionsCount - 1;
if (window.obj1626_onTap_runningActionsCount < 0) {
	window.obj1626_onTap_runningActionsCount = 0;
} else if (window.obj1626_onTap_runningActionsCount == 0) {
	obj1626_onTap_actionGroup1();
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
				window.obj1626_onTap_runningActionsCount = window.obj1626_onTap_runningActionsCount - 1;
if (window.obj1626_onTap_runningActionsCount < 0) {
	window.obj1626_onTap_runningActionsCount = 0;
} else if (window.obj1626_onTap_runningActionsCount == 0) {
	obj1626_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj3283 
stopMovie_1628();
function stopMovie_1628() {
	window.obj1626_onTap_runningActionsCount = obj1626_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3283")[0];
	myVideo.pause();
	window.obj1626_onTap_runningActionsCount = window.obj1626_onTap_runningActionsCount - 1;
if (window.obj1626_onTap_runningActionsCount < 0) {
	window.obj1626_onTap_runningActionsCount = 0;
} else if (window.obj1626_onTap_runningActionsCount == 0) {
	obj1626_onTap_actionGroup1();
}
}


















};
obj1626_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1626_onTap_activeActionGroupIndex = -1;
		$("#obj1626").trigger("obj1626_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1626) {
				console.warn("de-queueing event obj1626." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1626").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1626_onTap_activeActionGroupIndex = 1;
	























};
obj1623_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1623_onTap_activeActionGroupIndex = -1;
		$("#obj1623").trigger("obj1623_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1623) {
				console.warn("de-queueing event obj1623." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1623").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1623_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1625();
function goToPage_1625() {
	window.obj1623_onTap_runningActionsCount = obj1623_onTap_runningActionsCount + 1;
	$("#anchor110")[0].click();
	window.obj1623_onTap_runningActionsCount = window.obj1623_onTap_runningActionsCount - 1;
if (window.obj1623_onTap_runningActionsCount < 0) {
	window.obj1623_onTap_runningActionsCount = 0;
} else if (window.obj1623_onTap_runningActionsCount == 0) {
	obj1623_onTap_actionGroup1();
}
}






















};
obj1623_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1623_onTap_activeActionGroupIndex = -1;
		$("#obj1623").trigger("obj1623_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1623) {
				console.warn("de-queueing event obj1623." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1623").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1623_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		











































/*
 *
 *   obj2219: Event Touch Down
 *
 */
$("#obj2219").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2219_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2219_onTap is still running");
	return;
}
var obj2219_onTap_runningActionsCount = 0;
var obj2219_onTap_loopCount = 0;
obj2219_onTap_actionGroup0();
});




















/*
 *
 *   obj1645: Event Touch Down
 *
 */
$("#obj1645").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1645_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1645_onTap is still running");
	return;
}
var obj1645_onTap_runningActionsCount = 0;
var obj1645_onTap_loopCount = 0;
obj1645_onTap_actionGroup0();
});










/*
 *
 *   obj1642: Event Touch Down
 *
 */
$("#obj1642").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1642_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1642_onTap is still running");
	return;
}
var obj1642_onTap_runningActionsCount = 0;
var obj1642_onTap_loopCount = 0;
obj1642_onTap_actionGroup0();
});










/*
 *
 *   obj1633: Event Touch Down
 *
 */
$("#obj1633").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1633_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1633_onTap is still running");
	return;
}
var obj1633_onTap_runningActionsCount = 0;
var obj1633_onTap_loopCount = 0;
obj1633_onTap_actionGroup0();
});










/*
 *
 *   obj1626: Event Touch Down
 *
 */
$("#obj1626").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1626_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1626_onTap is still running");
	return;
}
var obj1626_onTap_runningActionsCount = 0;
var obj1626_onTap_loopCount = 0;
obj1626_onTap_actionGroup0();
});




















/*
 *
 *   obj1623: Event Touch Down
 *
 */
$("#obj1623").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1623_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1623_onTap is still running");
	return;
}
var obj1623_onTap_runningActionsCount = 0;
var obj1623_onTap_loopCount = 0;
obj1623_onTap_actionGroup0();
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
	
$("#obj1654").trigger('SCEventShow');
$("#obj1652").trigger('SCEventShow');
$("#obj1656").trigger('SCEventShow');
$("#obj2219").trigger('SCEventShow');
$("#obj1621").trigger('SCEventShow');
$("#obj1645").trigger('SCEventShow');
$("#obj1642").trigger('SCEventShow');
$("#obj1633").trigger('SCEventShow');
$("#obj1639").trigger('SCEventShow');
$("#obj1623").trigger('SCEventShow');
	
});