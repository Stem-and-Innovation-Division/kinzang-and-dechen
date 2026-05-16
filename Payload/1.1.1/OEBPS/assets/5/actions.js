pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 823;
pubcoder.page.title = pubcoder.page.title || "5";
pubcoder.page.number = pubcoder.page.number || 5;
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
var obj868_onTap_activeActionGroupIndex = -1;
var obj868_onTap_runningActionsCount = 0;
var obj868_onTap_loopCount = 0;
var obj851_onTap_activeActionGroupIndex = -1;
var obj851_onTap_runningActionsCount = 0;
var obj851_onTap_loopCount = 0;
var obj865_onTap_activeActionGroupIndex = -1;
var obj865_onTap_runningActionsCount = 0;
var obj865_onTap_loopCount = 0;
var obj874_onTap_activeActionGroupIndex = -1;
var obj874_onTap_runningActionsCount = 0;
var obj874_onTap_loopCount = 0;
var obj858_onTap_activeActionGroupIndex = -1;
var obj858_onTap_runningActionsCount = 0;
var obj858_onTap_loopCount = 0;
var obj880_onTap_activeActionGroupIndex = -1;
var obj880_onTap_runningActionsCount = 0;
var obj880_onTap_loopCount = 0;
var obj2280_onTap_activeActionGroupIndex = -1;
var obj2280_onTap_runningActionsCount = 0;
var obj2280_onTap_loopCount = 0;
var obj842_onTap_activeActionGroupIndex = -1;
var obj842_onTap_runningActionsCount = 0;
var obj842_onTap_loopCount = 0;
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
		
obj868_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj868_onTap_activeActionGroupIndex = -1;
		$("#obj868").trigger("obj868_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 868) {
				console.warn("de-queueing event obj868." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj868").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj868_onTap_activeActionGroupIndex = 0;
	

















//	action: Noop
noop_870();
function noop_870() {
	window.obj868_onTap_runningActionsCount = obj868_onTap_runningActionsCount + 1;
	setTimeout(function() {
		window.obj868_onTap_runningActionsCount = window.obj868_onTap_runningActionsCount - 1;
if (window.obj868_onTap_runningActionsCount < 0) {
	window.obj868_onTap_runningActionsCount = 0;
} else if (window.obj868_onTap_runningActionsCount == 0) {
	obj868_onTap_actionGroup1();
}
	}, 1);
}





};
obj868_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj868_onTap_activeActionGroupIndex = -1;
		$("#obj868").trigger("obj868_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 868) {
				console.warn("de-queueing event obj868." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj868").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj868_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj868 
hide_872();
function hide_872() {
	var selector = "#obj868";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj868_onTap_runningActionsCount = obj868_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj868_onTap_runningActionsCount = window.obj868_onTap_runningActionsCount - 1;
if (window.obj868_onTap_runningActionsCount < 0) {
	window.obj868_onTap_runningActionsCount = 0;
} else if (window.obj868_onTap_runningActionsCount == 0) {
	obj868_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_872(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj868_onTap_runningActionsCount = window.obj868_onTap_runningActionsCount - 1;
if (window.obj868_onTap_runningActionsCount < 0) {
	window.obj868_onTap_runningActionsCount = 0;
} else if (window.obj868_onTap_runningActionsCount == 0) {
	obj868_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj856
(function(){
	window.obj868_onTap_runningActionsCount = obj868_onTap_runningActionsCount + 1;

	var selector = "#obj856";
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
					window.obj868_onTap_runningActionsCount = window.obj868_onTap_runningActionsCount - 1;
if (window.obj868_onTap_runningActionsCount < 0) {
	window.obj868_onTap_runningActionsCount = 0;
} else if (window.obj868_onTap_runningActionsCount == 0) {
	obj868_onTap_actionGroup2();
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
				window.obj868_onTap_runningActionsCount = window.obj868_onTap_runningActionsCount - 1;
if (window.obj868_onTap_runningActionsCount < 0) {
	window.obj868_onTap_runningActionsCount = 0;
} else if (window.obj868_onTap_runningActionsCount == 0) {
	obj868_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj868_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj868_onTap_activeActionGroupIndex = -1;
		$("#obj868").trigger("obj868_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 868) {
				console.warn("de-queueing event obj868." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj868").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj868_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj880
(function(){
	window.obj868_onTap_runningActionsCount = obj868_onTap_runningActionsCount + 1;

	var selector = "#obj880";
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
					window.obj868_onTap_runningActionsCount = window.obj868_onTap_runningActionsCount - 1;
if (window.obj868_onTap_runningActionsCount < 0) {
	window.obj868_onTap_runningActionsCount = 0;
} else if (window.obj868_onTap_runningActionsCount == 0) {
	obj868_onTap_actionGroup3();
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
				window.obj868_onTap_runningActionsCount = window.obj868_onTap_runningActionsCount - 1;
if (window.obj868_onTap_runningActionsCount < 0) {
	window.obj868_onTap_runningActionsCount = 0;
} else if (window.obj868_onTap_runningActionsCount == 0) {
	obj868_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj868_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj868_onTap_activeActionGroupIndex = -1;
		$("#obj868").trigger("obj868_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 868) {
				console.warn("de-queueing event obj868." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj868").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj868_onTap_activeActionGroupIndex = 3;
	























};
obj851_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj851_onTap_activeActionGroupIndex = -1;
		$("#obj851").trigger("obj851_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 851) {
				console.warn("de-queueing event obj851." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj851").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj851_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_853();
function goToPage_853() {
	window.obj851_onTap_runningActionsCount = obj851_onTap_runningActionsCount + 1;
	$("#anchor45")[0].click();
	window.obj851_onTap_runningActionsCount = window.obj851_onTap_runningActionsCount - 1;
if (window.obj851_onTap_runningActionsCount < 0) {
	window.obj851_onTap_runningActionsCount = 0;
} else if (window.obj851_onTap_runningActionsCount == 0) {
	obj851_onTap_actionGroup1();
}
}






















};
obj851_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj851_onTap_activeActionGroupIndex = -1;
		$("#obj851").trigger("obj851_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 851) {
				console.warn("de-queueing event obj851." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj851").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj851_onTap_activeActionGroupIndex = 1;
	























};
obj865_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj865_onTap_activeActionGroupIndex = -1;
		$("#obj865").trigger("obj865_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 865) {
				console.warn("de-queueing event obj865." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj865").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj865_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_867();
function goToPage_867() {
	window.obj865_onTap_runningActionsCount = obj865_onTap_runningActionsCount + 1;
	$("#anchor46")[0].click();
	window.obj865_onTap_runningActionsCount = window.obj865_onTap_runningActionsCount - 1;
if (window.obj865_onTap_runningActionsCount < 0) {
	window.obj865_onTap_runningActionsCount = 0;
} else if (window.obj865_onTap_runningActionsCount == 0) {
	obj865_onTap_actionGroup1();
}
}






















};
obj865_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj865_onTap_activeActionGroupIndex = -1;
		$("#obj865").trigger("obj865_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 865) {
				console.warn("de-queueing event obj865." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj865").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj865_onTap_activeActionGroupIndex = 1;
	























};
obj874_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj874_onTap_activeActionGroupIndex = -1;
		$("#obj874").trigger("obj874_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 874) {
				console.warn("de-queueing event obj874." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj874").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj874_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2313
(function(){
	window.obj874_onTap_runningActionsCount = obj874_onTap_runningActionsCount + 1;

	var selector = "#obj2313";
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
					window.obj874_onTap_runningActionsCount = window.obj874_onTap_runningActionsCount - 1;
if (window.obj874_onTap_runningActionsCount < 0) {
	window.obj874_onTap_runningActionsCount = 0;
} else if (window.obj874_onTap_runningActionsCount == 0) {
	obj874_onTap_actionGroup1();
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
				window.obj874_onTap_runningActionsCount = window.obj874_onTap_runningActionsCount - 1;
if (window.obj874_onTap_runningActionsCount < 0) {
	window.obj874_onTap_runningActionsCount = 0;
} else if (window.obj874_onTap_runningActionsCount == 0) {
	obj874_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj874_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj874_onTap_activeActionGroupIndex = -1;
		$("#obj874").trigger("obj874_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 874) {
				console.warn("de-queueing event obj874." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj874").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj874_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2313 
playMovie_877();
function playMovie_877() {
	window.obj874_onTap_runningActionsCount = obj874_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2313")[0];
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
		    window.obj874_onTap_runningActionsCount = window.obj874_onTap_runningActionsCount - 1;
if (window.obj874_onTap_runningActionsCount < 0) {
	window.obj874_onTap_runningActionsCount = 0;
} else if (window.obj874_onTap_runningActionsCount == 0) {
	obj874_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj874_onTap_runningActionsCount = window.obj874_onTap_runningActionsCount - 1;
if (window.obj874_onTap_runningActionsCount < 0) {
	window.obj874_onTap_runningActionsCount = 0;
} else if (window.obj874_onTap_runningActionsCount == 0) {
	obj874_onTap_actionGroup2();
}
	}
}



















};
obj874_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj874_onTap_activeActionGroupIndex = -1;
		$("#obj874").trigger("obj874_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 874) {
				console.warn("de-queueing event obj874." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj874").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj874_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj874 
hide_878();
function hide_878() {
	var selector = "#obj874";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj874_onTap_runningActionsCount = obj874_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj874_onTap_runningActionsCount = window.obj874_onTap_runningActionsCount - 1;
if (window.obj874_onTap_runningActionsCount < 0) {
	window.obj874_onTap_runningActionsCount = 0;
} else if (window.obj874_onTap_runningActionsCount == 0) {
	obj874_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_878(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj874_onTap_runningActionsCount = window.obj874_onTap_runningActionsCount - 1;
if (window.obj874_onTap_runningActionsCount < 0) {
	window.obj874_onTap_runningActionsCount = 0;
} else if (window.obj874_onTap_runningActionsCount == 0) {
	obj874_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj874_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj874_onTap_activeActionGroupIndex = -1;
		$("#obj874").trigger("obj874_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 874) {
				console.warn("de-queueing event obj874." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj874").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj874_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj858
(function(){
	window.obj874_onTap_runningActionsCount = obj874_onTap_runningActionsCount + 1;

	var selector = "#obj858";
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
					window.obj874_onTap_runningActionsCount = window.obj874_onTap_runningActionsCount - 1;
if (window.obj874_onTap_runningActionsCount < 0) {
	window.obj874_onTap_runningActionsCount = 0;
} else if (window.obj874_onTap_runningActionsCount == 0) {
	obj874_onTap_actionGroup4();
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
				window.obj874_onTap_runningActionsCount = window.obj874_onTap_runningActionsCount - 1;
if (window.obj874_onTap_runningActionsCount < 0) {
	window.obj874_onTap_runningActionsCount = 0;
} else if (window.obj874_onTap_runningActionsCount == 0) {
	obj874_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj874_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj874_onTap_activeActionGroupIndex = -1;
		$("#obj874").trigger("obj874_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 874) {
				console.warn("de-queueing event obj874." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj874").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj874_onTap_activeActionGroupIndex = 4;
	























};
obj858_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj858_onTap_activeActionGroupIndex = -1;
		$("#obj858").trigger("obj858_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 858) {
				console.warn("de-queueing event obj858." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj858").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj858_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2313 
hide_861();
function hide_861() {
	var selector = "#obj2313";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj858_onTap_runningActionsCount = obj858_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj858_onTap_runningActionsCount = window.obj858_onTap_runningActionsCount - 1;
if (window.obj858_onTap_runningActionsCount < 0) {
	window.obj858_onTap_runningActionsCount = 0;
} else if (window.obj858_onTap_runningActionsCount == 0) {
	obj858_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_861(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj858_onTap_runningActionsCount = window.obj858_onTap_runningActionsCount - 1;
if (window.obj858_onTap_runningActionsCount < 0) {
	window.obj858_onTap_runningActionsCount = 0;
} else if (window.obj858_onTap_runningActionsCount == 0) {
	obj858_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj858 
hide_862();
function hide_862() {
	var selector = "#obj858";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj858_onTap_runningActionsCount = obj858_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj858_onTap_runningActionsCount = window.obj858_onTap_runningActionsCount - 1;
if (window.obj858_onTap_runningActionsCount < 0) {
	window.obj858_onTap_runningActionsCount = 0;
} else if (window.obj858_onTap_runningActionsCount == 0) {
	obj858_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_862(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj858_onTap_runningActionsCount = window.obj858_onTap_runningActionsCount - 1;
if (window.obj858_onTap_runningActionsCount < 0) {
	window.obj858_onTap_runningActionsCount = 0;
} else if (window.obj858_onTap_runningActionsCount == 0) {
	obj858_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj874
(function(){
	window.obj858_onTap_runningActionsCount = obj858_onTap_runningActionsCount + 1;

	var selector = "#obj874";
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
					window.obj858_onTap_runningActionsCount = window.obj858_onTap_runningActionsCount - 1;
if (window.obj858_onTap_runningActionsCount < 0) {
	window.obj858_onTap_runningActionsCount = 0;
} else if (window.obj858_onTap_runningActionsCount == 0) {
	obj858_onTap_actionGroup1();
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
				window.obj858_onTap_runningActionsCount = window.obj858_onTap_runningActionsCount - 1;
if (window.obj858_onTap_runningActionsCount < 0) {
	window.obj858_onTap_runningActionsCount = 0;
} else if (window.obj858_onTap_runningActionsCount == 0) {
	obj858_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2313 
stopMovie_860();
function stopMovie_860() {
	window.obj858_onTap_runningActionsCount = obj858_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2313")[0];
	myVideo.pause();
	window.obj858_onTap_runningActionsCount = window.obj858_onTap_runningActionsCount - 1;
if (window.obj858_onTap_runningActionsCount < 0) {
	window.obj858_onTap_runningActionsCount = 0;
} else if (window.obj858_onTap_runningActionsCount == 0) {
	obj858_onTap_actionGroup1();
}
}


















};
obj858_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj858_onTap_activeActionGroupIndex = -1;
		$("#obj858").trigger("obj858_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 858) {
				console.warn("de-queueing event obj858." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj858").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj858_onTap_activeActionGroupIndex = 1;
	























};
obj880_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj880_onTap_activeActionGroupIndex = -1;
		$("#obj880").trigger("obj880_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 880) {
				console.warn("de-queueing event obj880." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj880").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj880_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj856 
hide_882();
function hide_882() {
	var selector = "#obj856";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj880_onTap_runningActionsCount = obj880_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj880_onTap_runningActionsCount = window.obj880_onTap_runningActionsCount - 1;
if (window.obj880_onTap_runningActionsCount < 0) {
	window.obj880_onTap_runningActionsCount = 0;
} else if (window.obj880_onTap_runningActionsCount == 0) {
	obj880_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_882(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj880_onTap_runningActionsCount = window.obj880_onTap_runningActionsCount - 1;
if (window.obj880_onTap_runningActionsCount < 0) {
	window.obj880_onTap_runningActionsCount = 0;
} else if (window.obj880_onTap_runningActionsCount == 0) {
	obj880_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj880 
hide_883();
function hide_883() {
	var selector = "#obj880";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj880_onTap_runningActionsCount = obj880_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj880_onTap_runningActionsCount = window.obj880_onTap_runningActionsCount - 1;
if (window.obj880_onTap_runningActionsCount < 0) {
	window.obj880_onTap_runningActionsCount = 0;
} else if (window.obj880_onTap_runningActionsCount == 0) {
	obj880_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_883(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj880_onTap_runningActionsCount = window.obj880_onTap_runningActionsCount - 1;
if (window.obj880_onTap_runningActionsCount < 0) {
	window.obj880_onTap_runningActionsCount = 0;
} else if (window.obj880_onTap_runningActionsCount == 0) {
	obj880_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj856
(function(){
	window.obj880_onTap_runningActionsCount = obj880_onTap_runningActionsCount + 1;

	var selector = "#obj856";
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
					window.obj880_onTap_runningActionsCount = window.obj880_onTap_runningActionsCount - 1;
if (window.obj880_onTap_runningActionsCount < 0) {
	window.obj880_onTap_runningActionsCount = 0;
} else if (window.obj880_onTap_runningActionsCount == 0) {
	obj880_onTap_actionGroup1();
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
				window.obj880_onTap_runningActionsCount = window.obj880_onTap_runningActionsCount - 1;
if (window.obj880_onTap_runningActionsCount < 0) {
	window.obj880_onTap_runningActionsCount = 0;
} else if (window.obj880_onTap_runningActionsCount == 0) {
	obj880_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj880_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj880_onTap_activeActionGroupIndex = -1;
		$("#obj880").trigger("obj880_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 880) {
				console.warn("de-queueing event obj880." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj880").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj880_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj868
(function(){
	window.obj880_onTap_runningActionsCount = obj880_onTap_runningActionsCount + 1;

	var selector = "#obj868";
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
					window.obj880_onTap_runningActionsCount = window.obj880_onTap_runningActionsCount - 1;
if (window.obj880_onTap_runningActionsCount < 0) {
	window.obj880_onTap_runningActionsCount = 0;
} else if (window.obj880_onTap_runningActionsCount == 0) {
	obj880_onTap_actionGroup2();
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
				window.obj880_onTap_runningActionsCount = window.obj880_onTap_runningActionsCount - 1;
if (window.obj880_onTap_runningActionsCount < 0) {
	window.obj880_onTap_runningActionsCount = 0;
} else if (window.obj880_onTap_runningActionsCount == 0) {
	obj880_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj880_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj880_onTap_activeActionGroupIndex = -1;
		$("#obj880").trigger("obj880_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 880) {
				console.warn("de-queueing event obj880." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj880").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj880_onTap_activeActionGroupIndex = 2;
	























};
obj2280_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2280_onTap_activeActionGroupIndex = -1;
		$("#obj2280").trigger("obj2280_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2280) {
				console.warn("de-queueing event obj2280." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2280").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2280_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2282();
function goToPage_2282() {
	window.obj2280_onTap_runningActionsCount = obj2280_onTap_runningActionsCount + 1;
	$("#anchor47")[0].click();
	window.obj2280_onTap_runningActionsCount = window.obj2280_onTap_runningActionsCount - 1;
if (window.obj2280_onTap_runningActionsCount < 0) {
	window.obj2280_onTap_runningActionsCount = 0;
} else if (window.obj2280_onTap_runningActionsCount == 0) {
	obj2280_onTap_actionGroup1();
}
}






















};
obj2280_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2280_onTap_activeActionGroupIndex = -1;
		$("#obj2280").trigger("obj2280_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2280) {
				console.warn("de-queueing event obj2280." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2280").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2280_onTap_activeActionGroupIndex = 1;
	























};
obj842_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj842_onTap_activeActionGroupIndex = -1;
		$("#obj842").trigger("obj842_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 842) {
				console.warn("de-queueing event obj842." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj842").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj842_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_844();
function goToPage_844() {
	window.obj842_onTap_runningActionsCount = obj842_onTap_runningActionsCount + 1;
	$("#anchor48")[0].click();
	window.obj842_onTap_runningActionsCount = window.obj842_onTap_runningActionsCount - 1;
if (window.obj842_onTap_runningActionsCount < 0) {
	window.obj842_onTap_runningActionsCount = 0;
} else if (window.obj842_onTap_runningActionsCount == 0) {
	obj842_onTap_actionGroup1();
}
}






















};
obj842_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj842_onTap_activeActionGroupIndex = -1;
		$("#obj842").trigger("obj842_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 842) {
				console.warn("de-queueing event obj842." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj842").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj842_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		





















































/*
 *
 *   obj868: Event Touch Down
 *
 */
$("#obj868").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj868_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj868_onTap is still running");
	return;
}
var obj868_onTap_runningActionsCount = 0;
var obj868_onTap_loopCount = 0;
obj868_onTap_actionGroup0();
});










/*
 *
 *   obj851: Event Touch Down
 *
 */
$("#obj851").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj851_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj851_onTap is still running");
	return;
}
var obj851_onTap_runningActionsCount = 0;
var obj851_onTap_loopCount = 0;
obj851_onTap_actionGroup0();
});










/*
 *
 *   obj865: Event Touch Down
 *
 */
$("#obj865").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj865_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj865_onTap is still running");
	return;
}
var obj865_onTap_runningActionsCount = 0;
var obj865_onTap_loopCount = 0;
obj865_onTap_actionGroup0();
});




















/*
 *
 *   obj874: Event Touch Down
 *
 */
$("#obj874").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj874_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj874_onTap is still running");
	return;
}
var obj874_onTap_runningActionsCount = 0;
var obj874_onTap_loopCount = 0;
obj874_onTap_actionGroup0();
});










/*
 *
 *   obj858: Event Touch Down
 *
 */
$("#obj858").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj858_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj858_onTap is still running");
	return;
}
var obj858_onTap_runningActionsCount = 0;
var obj858_onTap_loopCount = 0;
obj858_onTap_actionGroup0();
});










/*
 *
 *   obj880: Event Touch Down
 *
 */
$("#obj880").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj880_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj880_onTap is still running");
	return;
}
var obj880_onTap_runningActionsCount = 0;
var obj880_onTap_loopCount = 0;
obj880_onTap_actionGroup0();
});










/*
 *
 *   obj2280: Event Touch Down
 *
 */
$("#obj2280").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2280_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2280_onTap is still running");
	return;
}
var obj2280_onTap_runningActionsCount = 0;
var obj2280_onTap_loopCount = 0;
obj2280_onTap_actionGroup0();
});










/*
 *
 *   obj842: Event Touch Down
 *
 */
$("#obj842").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj842_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj842_onTap is still running");
	return;
}
var obj842_onTap_runningActionsCount = 0;
var obj842_onTap_loopCount = 0;
obj842_onTap_actionGroup0();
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
	
$("#obj960").trigger('SCEventShow');
$("#obj2260").trigger('SCEventShow');
$("#obj856").trigger('SCEventShow');
$("#obj840").trigger('SCEventShow');
$("#obj851").trigger('SCEventShow');
$("#obj865").trigger('SCEventShow');
$("#obj848").trigger('SCEventShow');
$("#obj874").trigger('SCEventShow');
$("#obj880").trigger('SCEventShow');
$("#obj2280").trigger('SCEventShow');
$("#obj842").trigger('SCEventShow');
	
});