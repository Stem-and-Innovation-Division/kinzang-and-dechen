pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 760;
pubcoder.page.title = pubcoder.page.title || "7";
pubcoder.page.number = pubcoder.page.number || 7;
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
var obj805_onTap_activeActionGroupIndex = -1;
var obj805_onTap_runningActionsCount = 0;
var obj805_onTap_loopCount = 0;
var obj788_onTap_activeActionGroupIndex = -1;
var obj788_onTap_runningActionsCount = 0;
var obj788_onTap_loopCount = 0;
var obj802_onTap_activeActionGroupIndex = -1;
var obj802_onTap_runningActionsCount = 0;
var obj802_onTap_loopCount = 0;
var obj811_onTap_activeActionGroupIndex = -1;
var obj811_onTap_runningActionsCount = 0;
var obj811_onTap_loopCount = 0;
var obj795_onTap_activeActionGroupIndex = -1;
var obj795_onTap_runningActionsCount = 0;
var obj795_onTap_loopCount = 0;
var obj817_onTap_activeActionGroupIndex = -1;
var obj817_onTap_runningActionsCount = 0;
var obj817_onTap_loopCount = 0;
var obj2286_onTap_activeActionGroupIndex = -1;
var obj2286_onTap_runningActionsCount = 0;
var obj2286_onTap_loopCount = 0;
var obj779_onTap_activeActionGroupIndex = -1;
var obj779_onTap_runningActionsCount = 0;
var obj779_onTap_loopCount = 0;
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
		
obj805_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj805_onTap_activeActionGroupIndex = -1;
		$("#obj805").trigger("obj805_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 805) {
				console.warn("de-queueing event obj805." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj805").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj805_onTap_activeActionGroupIndex = 0;
	

















//	action: Noop
noop_807();
function noop_807() {
	window.obj805_onTap_runningActionsCount = obj805_onTap_runningActionsCount + 1;
	setTimeout(function() {
		window.obj805_onTap_runningActionsCount = window.obj805_onTap_runningActionsCount - 1;
if (window.obj805_onTap_runningActionsCount < 0) {
	window.obj805_onTap_runningActionsCount = 0;
} else if (window.obj805_onTap_runningActionsCount == 0) {
	obj805_onTap_actionGroup1();
}
	}, 1);
}





};
obj805_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj805_onTap_activeActionGroupIndex = -1;
		$("#obj805").trigger("obj805_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 805) {
				console.warn("de-queueing event obj805." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj805").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj805_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj805 
hide_809();
function hide_809() {
	var selector = "#obj805";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj805_onTap_runningActionsCount = obj805_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj805_onTap_runningActionsCount = window.obj805_onTap_runningActionsCount - 1;
if (window.obj805_onTap_runningActionsCount < 0) {
	window.obj805_onTap_runningActionsCount = 0;
} else if (window.obj805_onTap_runningActionsCount == 0) {
	obj805_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_809(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj805_onTap_runningActionsCount = window.obj805_onTap_runningActionsCount - 1;
if (window.obj805_onTap_runningActionsCount < 0) {
	window.obj805_onTap_runningActionsCount = 0;
} else if (window.obj805_onTap_runningActionsCount == 0) {
	obj805_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj793
(function(){
	window.obj805_onTap_runningActionsCount = obj805_onTap_runningActionsCount + 1;

	var selector = "#obj793";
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
					window.obj805_onTap_runningActionsCount = window.obj805_onTap_runningActionsCount - 1;
if (window.obj805_onTap_runningActionsCount < 0) {
	window.obj805_onTap_runningActionsCount = 0;
} else if (window.obj805_onTap_runningActionsCount == 0) {
	obj805_onTap_actionGroup2();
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
				window.obj805_onTap_runningActionsCount = window.obj805_onTap_runningActionsCount - 1;
if (window.obj805_onTap_runningActionsCount < 0) {
	window.obj805_onTap_runningActionsCount = 0;
} else if (window.obj805_onTap_runningActionsCount == 0) {
	obj805_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj805_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj805_onTap_activeActionGroupIndex = -1;
		$("#obj805").trigger("obj805_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 805) {
				console.warn("de-queueing event obj805." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj805").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj805_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj817
(function(){
	window.obj805_onTap_runningActionsCount = obj805_onTap_runningActionsCount + 1;

	var selector = "#obj817";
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
					window.obj805_onTap_runningActionsCount = window.obj805_onTap_runningActionsCount - 1;
if (window.obj805_onTap_runningActionsCount < 0) {
	window.obj805_onTap_runningActionsCount = 0;
} else if (window.obj805_onTap_runningActionsCount == 0) {
	obj805_onTap_actionGroup3();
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
				window.obj805_onTap_runningActionsCount = window.obj805_onTap_runningActionsCount - 1;
if (window.obj805_onTap_runningActionsCount < 0) {
	window.obj805_onTap_runningActionsCount = 0;
} else if (window.obj805_onTap_runningActionsCount == 0) {
	obj805_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj805_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj805_onTap_activeActionGroupIndex = -1;
		$("#obj805").trigger("obj805_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 805) {
				console.warn("de-queueing event obj805." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj805").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj805_onTap_activeActionGroupIndex = 3;
	























};
obj788_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj788_onTap_activeActionGroupIndex = -1;
		$("#obj788").trigger("obj788_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 788) {
				console.warn("de-queueing event obj788." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj788").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj788_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_790();
function goToPage_790() {
	window.obj788_onTap_runningActionsCount = obj788_onTap_runningActionsCount + 1;
	$("#anchor59")[0].click();
	window.obj788_onTap_runningActionsCount = window.obj788_onTap_runningActionsCount - 1;
if (window.obj788_onTap_runningActionsCount < 0) {
	window.obj788_onTap_runningActionsCount = 0;
} else if (window.obj788_onTap_runningActionsCount == 0) {
	obj788_onTap_actionGroup1();
}
}






















};
obj788_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj788_onTap_activeActionGroupIndex = -1;
		$("#obj788").trigger("obj788_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 788) {
				console.warn("de-queueing event obj788." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj788").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj788_onTap_activeActionGroupIndex = 1;
	























};
obj802_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj802_onTap_activeActionGroupIndex = -1;
		$("#obj802").trigger("obj802_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 802) {
				console.warn("de-queueing event obj802." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj802").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj802_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_804();
function goToPage_804() {
	window.obj802_onTap_runningActionsCount = obj802_onTap_runningActionsCount + 1;
	$("#anchor60")[0].click();
	window.obj802_onTap_runningActionsCount = window.obj802_onTap_runningActionsCount - 1;
if (window.obj802_onTap_runningActionsCount < 0) {
	window.obj802_onTap_runningActionsCount = 0;
} else if (window.obj802_onTap_runningActionsCount == 0) {
	obj802_onTap_actionGroup1();
}
}






















};
obj802_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj802_onTap_activeActionGroupIndex = -1;
		$("#obj802").trigger("obj802_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 802) {
				console.warn("de-queueing event obj802." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj802").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj802_onTap_activeActionGroupIndex = 1;
	























};
obj811_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj811_onTap_activeActionGroupIndex = -1;
		$("#obj811").trigger("obj811_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 811) {
				console.warn("de-queueing event obj811." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj811").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj811_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2319
(function(){
	window.obj811_onTap_runningActionsCount = obj811_onTap_runningActionsCount + 1;

	var selector = "#obj2319";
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
					window.obj811_onTap_runningActionsCount = window.obj811_onTap_runningActionsCount - 1;
if (window.obj811_onTap_runningActionsCount < 0) {
	window.obj811_onTap_runningActionsCount = 0;
} else if (window.obj811_onTap_runningActionsCount == 0) {
	obj811_onTap_actionGroup1();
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
				window.obj811_onTap_runningActionsCount = window.obj811_onTap_runningActionsCount - 1;
if (window.obj811_onTap_runningActionsCount < 0) {
	window.obj811_onTap_runningActionsCount = 0;
} else if (window.obj811_onTap_runningActionsCount == 0) {
	obj811_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj811_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj811_onTap_activeActionGroupIndex = -1;
		$("#obj811").trigger("obj811_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 811) {
				console.warn("de-queueing event obj811." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj811").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj811_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2319 
playMovie_814();
function playMovie_814() {
	window.obj811_onTap_runningActionsCount = obj811_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2319")[0];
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
		    window.obj811_onTap_runningActionsCount = window.obj811_onTap_runningActionsCount - 1;
if (window.obj811_onTap_runningActionsCount < 0) {
	window.obj811_onTap_runningActionsCount = 0;
} else if (window.obj811_onTap_runningActionsCount == 0) {
	obj811_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj811_onTap_runningActionsCount = window.obj811_onTap_runningActionsCount - 1;
if (window.obj811_onTap_runningActionsCount < 0) {
	window.obj811_onTap_runningActionsCount = 0;
} else if (window.obj811_onTap_runningActionsCount == 0) {
	obj811_onTap_actionGroup2();
}
	}
}



















};
obj811_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj811_onTap_activeActionGroupIndex = -1;
		$("#obj811").trigger("obj811_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 811) {
				console.warn("de-queueing event obj811." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj811").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj811_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj811 
hide_815();
function hide_815() {
	var selector = "#obj811";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj811_onTap_runningActionsCount = obj811_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj811_onTap_runningActionsCount = window.obj811_onTap_runningActionsCount - 1;
if (window.obj811_onTap_runningActionsCount < 0) {
	window.obj811_onTap_runningActionsCount = 0;
} else if (window.obj811_onTap_runningActionsCount == 0) {
	obj811_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_815(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj811_onTap_runningActionsCount = window.obj811_onTap_runningActionsCount - 1;
if (window.obj811_onTap_runningActionsCount < 0) {
	window.obj811_onTap_runningActionsCount = 0;
} else if (window.obj811_onTap_runningActionsCount == 0) {
	obj811_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj811_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj811_onTap_activeActionGroupIndex = -1;
		$("#obj811").trigger("obj811_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 811) {
				console.warn("de-queueing event obj811." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj811").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj811_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj795
(function(){
	window.obj811_onTap_runningActionsCount = obj811_onTap_runningActionsCount + 1;

	var selector = "#obj795";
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
					window.obj811_onTap_runningActionsCount = window.obj811_onTap_runningActionsCount - 1;
if (window.obj811_onTap_runningActionsCount < 0) {
	window.obj811_onTap_runningActionsCount = 0;
} else if (window.obj811_onTap_runningActionsCount == 0) {
	obj811_onTap_actionGroup4();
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
				window.obj811_onTap_runningActionsCount = window.obj811_onTap_runningActionsCount - 1;
if (window.obj811_onTap_runningActionsCount < 0) {
	window.obj811_onTap_runningActionsCount = 0;
} else if (window.obj811_onTap_runningActionsCount == 0) {
	obj811_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj811_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj811_onTap_activeActionGroupIndex = -1;
		$("#obj811").trigger("obj811_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 811) {
				console.warn("de-queueing event obj811." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj811").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj811_onTap_activeActionGroupIndex = 4;
	























};
obj795_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj795_onTap_activeActionGroupIndex = -1;
		$("#obj795").trigger("obj795_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 795) {
				console.warn("de-queueing event obj795." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj795").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj795_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2319 
hide_798();
function hide_798() {
	var selector = "#obj2319";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj795_onTap_runningActionsCount = obj795_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj795_onTap_runningActionsCount = window.obj795_onTap_runningActionsCount - 1;
if (window.obj795_onTap_runningActionsCount < 0) {
	window.obj795_onTap_runningActionsCount = 0;
} else if (window.obj795_onTap_runningActionsCount == 0) {
	obj795_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_798(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj795_onTap_runningActionsCount = window.obj795_onTap_runningActionsCount - 1;
if (window.obj795_onTap_runningActionsCount < 0) {
	window.obj795_onTap_runningActionsCount = 0;
} else if (window.obj795_onTap_runningActionsCount == 0) {
	obj795_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj795 
hide_799();
function hide_799() {
	var selector = "#obj795";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj795_onTap_runningActionsCount = obj795_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj795_onTap_runningActionsCount = window.obj795_onTap_runningActionsCount - 1;
if (window.obj795_onTap_runningActionsCount < 0) {
	window.obj795_onTap_runningActionsCount = 0;
} else if (window.obj795_onTap_runningActionsCount == 0) {
	obj795_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_799(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj795_onTap_runningActionsCount = window.obj795_onTap_runningActionsCount - 1;
if (window.obj795_onTap_runningActionsCount < 0) {
	window.obj795_onTap_runningActionsCount = 0;
} else if (window.obj795_onTap_runningActionsCount == 0) {
	obj795_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj811
(function(){
	window.obj795_onTap_runningActionsCount = obj795_onTap_runningActionsCount + 1;

	var selector = "#obj811";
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
					window.obj795_onTap_runningActionsCount = window.obj795_onTap_runningActionsCount - 1;
if (window.obj795_onTap_runningActionsCount < 0) {
	window.obj795_onTap_runningActionsCount = 0;
} else if (window.obj795_onTap_runningActionsCount == 0) {
	obj795_onTap_actionGroup1();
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
				window.obj795_onTap_runningActionsCount = window.obj795_onTap_runningActionsCount - 1;
if (window.obj795_onTap_runningActionsCount < 0) {
	window.obj795_onTap_runningActionsCount = 0;
} else if (window.obj795_onTap_runningActionsCount == 0) {
	obj795_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2319 
stopMovie_797();
function stopMovie_797() {
	window.obj795_onTap_runningActionsCount = obj795_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2319")[0];
	myVideo.pause();
	window.obj795_onTap_runningActionsCount = window.obj795_onTap_runningActionsCount - 1;
if (window.obj795_onTap_runningActionsCount < 0) {
	window.obj795_onTap_runningActionsCount = 0;
} else if (window.obj795_onTap_runningActionsCount == 0) {
	obj795_onTap_actionGroup1();
}
}


















};
obj795_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj795_onTap_activeActionGroupIndex = -1;
		$("#obj795").trigger("obj795_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 795) {
				console.warn("de-queueing event obj795." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj795").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj795_onTap_activeActionGroupIndex = 1;
	























};
obj817_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj817_onTap_activeActionGroupIndex = -1;
		$("#obj817").trigger("obj817_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 817) {
				console.warn("de-queueing event obj817." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj817").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj817_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj793 
hide_819();
function hide_819() {
	var selector = "#obj793";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj817_onTap_runningActionsCount = obj817_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj817_onTap_runningActionsCount = window.obj817_onTap_runningActionsCount - 1;
if (window.obj817_onTap_runningActionsCount < 0) {
	window.obj817_onTap_runningActionsCount = 0;
} else if (window.obj817_onTap_runningActionsCount == 0) {
	obj817_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_819(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj817_onTap_runningActionsCount = window.obj817_onTap_runningActionsCount - 1;
if (window.obj817_onTap_runningActionsCount < 0) {
	window.obj817_onTap_runningActionsCount = 0;
} else if (window.obj817_onTap_runningActionsCount == 0) {
	obj817_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj817 
hide_820();
function hide_820() {
	var selector = "#obj817";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj817_onTap_runningActionsCount = obj817_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj817_onTap_runningActionsCount = window.obj817_onTap_runningActionsCount - 1;
if (window.obj817_onTap_runningActionsCount < 0) {
	window.obj817_onTap_runningActionsCount = 0;
} else if (window.obj817_onTap_runningActionsCount == 0) {
	obj817_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_820(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj817_onTap_runningActionsCount = window.obj817_onTap_runningActionsCount - 1;
if (window.obj817_onTap_runningActionsCount < 0) {
	window.obj817_onTap_runningActionsCount = 0;
} else if (window.obj817_onTap_runningActionsCount == 0) {
	obj817_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj793
(function(){
	window.obj817_onTap_runningActionsCount = obj817_onTap_runningActionsCount + 1;

	var selector = "#obj793";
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
					window.obj817_onTap_runningActionsCount = window.obj817_onTap_runningActionsCount - 1;
if (window.obj817_onTap_runningActionsCount < 0) {
	window.obj817_onTap_runningActionsCount = 0;
} else if (window.obj817_onTap_runningActionsCount == 0) {
	obj817_onTap_actionGroup1();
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
				window.obj817_onTap_runningActionsCount = window.obj817_onTap_runningActionsCount - 1;
if (window.obj817_onTap_runningActionsCount < 0) {
	window.obj817_onTap_runningActionsCount = 0;
} else if (window.obj817_onTap_runningActionsCount == 0) {
	obj817_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj817_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj817_onTap_activeActionGroupIndex = -1;
		$("#obj817").trigger("obj817_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 817) {
				console.warn("de-queueing event obj817." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj817").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj817_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj805
(function(){
	window.obj817_onTap_runningActionsCount = obj817_onTap_runningActionsCount + 1;

	var selector = "#obj805";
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
					window.obj817_onTap_runningActionsCount = window.obj817_onTap_runningActionsCount - 1;
if (window.obj817_onTap_runningActionsCount < 0) {
	window.obj817_onTap_runningActionsCount = 0;
} else if (window.obj817_onTap_runningActionsCount == 0) {
	obj817_onTap_actionGroup2();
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
				window.obj817_onTap_runningActionsCount = window.obj817_onTap_runningActionsCount - 1;
if (window.obj817_onTap_runningActionsCount < 0) {
	window.obj817_onTap_runningActionsCount = 0;
} else if (window.obj817_onTap_runningActionsCount == 0) {
	obj817_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj817_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj817_onTap_activeActionGroupIndex = -1;
		$("#obj817").trigger("obj817_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 817) {
				console.warn("de-queueing event obj817." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj817").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj817_onTap_activeActionGroupIndex = 2;
	























};
obj2286_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2286_onTap_activeActionGroupIndex = -1;
		$("#obj2286").trigger("obj2286_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2286) {
				console.warn("de-queueing event obj2286." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2286").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2286_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2288();
function goToPage_2288() {
	window.obj2286_onTap_runningActionsCount = obj2286_onTap_runningActionsCount + 1;
	$("#anchor61")[0].click();
	window.obj2286_onTap_runningActionsCount = window.obj2286_onTap_runningActionsCount - 1;
if (window.obj2286_onTap_runningActionsCount < 0) {
	window.obj2286_onTap_runningActionsCount = 0;
} else if (window.obj2286_onTap_runningActionsCount == 0) {
	obj2286_onTap_actionGroup1();
}
}






















};
obj2286_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2286_onTap_activeActionGroupIndex = -1;
		$("#obj2286").trigger("obj2286_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2286) {
				console.warn("de-queueing event obj2286." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2286").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2286_onTap_activeActionGroupIndex = 1;
	























};
obj779_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj779_onTap_activeActionGroupIndex = -1;
		$("#obj779").trigger("obj779_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 779) {
				console.warn("de-queueing event obj779." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj779").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj779_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_781();
function goToPage_781() {
	window.obj779_onTap_runningActionsCount = obj779_onTap_runningActionsCount + 1;
	$("#anchor62")[0].click();
	window.obj779_onTap_runningActionsCount = window.obj779_onTap_runningActionsCount - 1;
if (window.obj779_onTap_runningActionsCount < 0) {
	window.obj779_onTap_runningActionsCount = 0;
} else if (window.obj779_onTap_runningActionsCount == 0) {
	obj779_onTap_actionGroup1();
}
}






















};
obj779_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj779_onTap_activeActionGroupIndex = -1;
		$("#obj779").trigger("obj779_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 779) {
				console.warn("de-queueing event obj779." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj779").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj779_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		





















































/*
 *
 *   obj805: Event Touch Down
 *
 */
$("#obj805").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj805_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj805_onTap is still running");
	return;
}
var obj805_onTap_runningActionsCount = 0;
var obj805_onTap_loopCount = 0;
obj805_onTap_actionGroup0();
});










/*
 *
 *   obj788: Event Touch Down
 *
 */
$("#obj788").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj788_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj788_onTap is still running");
	return;
}
var obj788_onTap_runningActionsCount = 0;
var obj788_onTap_loopCount = 0;
obj788_onTap_actionGroup0();
});










/*
 *
 *   obj802: Event Touch Down
 *
 */
$("#obj802").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj802_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj802_onTap is still running");
	return;
}
var obj802_onTap_runningActionsCount = 0;
var obj802_onTap_loopCount = 0;
obj802_onTap_actionGroup0();
});




















/*
 *
 *   obj811: Event Touch Down
 *
 */
$("#obj811").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj811_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj811_onTap is still running");
	return;
}
var obj811_onTap_runningActionsCount = 0;
var obj811_onTap_loopCount = 0;
obj811_onTap_actionGroup0();
});










/*
 *
 *   obj795: Event Touch Down
 *
 */
$("#obj795").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj795_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj795_onTap is still running");
	return;
}
var obj795_onTap_runningActionsCount = 0;
var obj795_onTap_loopCount = 0;
obj795_onTap_actionGroup0();
});










/*
 *
 *   obj817: Event Touch Down
 *
 */
$("#obj817").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj817_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj817_onTap is still running");
	return;
}
var obj817_onTap_runningActionsCount = 0;
var obj817_onTap_loopCount = 0;
obj817_onTap_actionGroup0();
});










/*
 *
 *   obj2286: Event Touch Down
 *
 */
$("#obj2286").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2286_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2286_onTap is still running");
	return;
}
var obj2286_onTap_runningActionsCount = 0;
var obj2286_onTap_loopCount = 0;
obj2286_onTap_actionGroup0();
});










/*
 *
 *   obj779: Event Touch Down
 *
 */
$("#obj779").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj779_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj779_onTap is still running");
	return;
}
var obj779_onTap_runningActionsCount = 0;
var obj779_onTap_loopCount = 0;
obj779_onTap_actionGroup0();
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
	
$("#obj966").trigger('SCEventShow');
$("#obj2264").trigger('SCEventShow');
$("#obj793").trigger('SCEventShow');
$("#obj777").trigger('SCEventShow');
$("#obj788").trigger('SCEventShow');
$("#obj802").trigger('SCEventShow');
$("#obj785").trigger('SCEventShow');
$("#obj811").trigger('SCEventShow');
$("#obj817").trigger('SCEventShow');
$("#obj2286").trigger('SCEventShow');
$("#obj779").trigger('SCEventShow');
	
});