pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 886;
pubcoder.page.title = pubcoder.page.title || "6";
pubcoder.page.number = pubcoder.page.number || 6;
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
var obj914_onTap_activeActionGroupIndex = -1;
var obj914_onTap_runningActionsCount = 0;
var obj914_onTap_loopCount = 0;
var obj928_onTap_activeActionGroupIndex = -1;
var obj928_onTap_runningActionsCount = 0;
var obj928_onTap_loopCount = 0;
var obj937_onTap_activeActionGroupIndex = -1;
var obj937_onTap_runningActionsCount = 0;
var obj937_onTap_loopCount = 0;
var obj921_onTap_activeActionGroupIndex = -1;
var obj921_onTap_runningActionsCount = 0;
var obj921_onTap_loopCount = 0;
var obj943_onTap_activeActionGroupIndex = -1;
var obj943_onTap_runningActionsCount = 0;
var obj943_onTap_loopCount = 0;
var obj2283_onTap_activeActionGroupIndex = -1;
var obj2283_onTap_runningActionsCount = 0;
var obj2283_onTap_loopCount = 0;
var obj905_onTap_activeActionGroupIndex = -1;
var obj905_onTap_runningActionsCount = 0;
var obj905_onTap_loopCount = 0;
var obj931_onTap_activeActionGroupIndex = -1;
var obj931_onTap_runningActionsCount = 0;
var obj931_onTap_loopCount = 0;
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
		
obj914_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj914_onTap_activeActionGroupIndex = -1;
		$("#obj914").trigger("obj914_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 914) {
				console.warn("de-queueing event obj914." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj914").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj914_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_916();
function goToPage_916() {
	window.obj914_onTap_runningActionsCount = obj914_onTap_runningActionsCount + 1;
	$("#anchor52")[0].click();
	window.obj914_onTap_runningActionsCount = window.obj914_onTap_runningActionsCount - 1;
if (window.obj914_onTap_runningActionsCount < 0) {
	window.obj914_onTap_runningActionsCount = 0;
} else if (window.obj914_onTap_runningActionsCount == 0) {
	obj914_onTap_actionGroup1();
}
}






















};
obj914_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj914_onTap_activeActionGroupIndex = -1;
		$("#obj914").trigger("obj914_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 914) {
				console.warn("de-queueing event obj914." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj914").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj914_onTap_activeActionGroupIndex = 1;
	























};
obj928_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj928_onTap_activeActionGroupIndex = -1;
		$("#obj928").trigger("obj928_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 928) {
				console.warn("de-queueing event obj928." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj928").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj928_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_930();
function goToPage_930() {
	window.obj928_onTap_runningActionsCount = obj928_onTap_runningActionsCount + 1;
	$("#anchor53")[0].click();
	window.obj928_onTap_runningActionsCount = window.obj928_onTap_runningActionsCount - 1;
if (window.obj928_onTap_runningActionsCount < 0) {
	window.obj928_onTap_runningActionsCount = 0;
} else if (window.obj928_onTap_runningActionsCount == 0) {
	obj928_onTap_actionGroup1();
}
}






















};
obj928_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj928_onTap_activeActionGroupIndex = -1;
		$("#obj928").trigger("obj928_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 928) {
				console.warn("de-queueing event obj928." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj928").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj928_onTap_activeActionGroupIndex = 1;
	























};
obj937_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj937_onTap_activeActionGroupIndex = -1;
		$("#obj937").trigger("obj937_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 937) {
				console.warn("de-queueing event obj937." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj937").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj937_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2316
(function(){
	window.obj937_onTap_runningActionsCount = obj937_onTap_runningActionsCount + 1;

	var selector = "#obj2316";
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
					window.obj937_onTap_runningActionsCount = window.obj937_onTap_runningActionsCount - 1;
if (window.obj937_onTap_runningActionsCount < 0) {
	window.obj937_onTap_runningActionsCount = 0;
} else if (window.obj937_onTap_runningActionsCount == 0) {
	obj937_onTap_actionGroup1();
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
				window.obj937_onTap_runningActionsCount = window.obj937_onTap_runningActionsCount - 1;
if (window.obj937_onTap_runningActionsCount < 0) {
	window.obj937_onTap_runningActionsCount = 0;
} else if (window.obj937_onTap_runningActionsCount == 0) {
	obj937_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj937_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj937_onTap_activeActionGroupIndex = -1;
		$("#obj937").trigger("obj937_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 937) {
				console.warn("de-queueing event obj937." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj937").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj937_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2316 
playMovie_940();
function playMovie_940() {
	window.obj937_onTap_runningActionsCount = obj937_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2316")[0];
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
		    window.obj937_onTap_runningActionsCount = window.obj937_onTap_runningActionsCount - 1;
if (window.obj937_onTap_runningActionsCount < 0) {
	window.obj937_onTap_runningActionsCount = 0;
} else if (window.obj937_onTap_runningActionsCount == 0) {
	obj937_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj937_onTap_runningActionsCount = window.obj937_onTap_runningActionsCount - 1;
if (window.obj937_onTap_runningActionsCount < 0) {
	window.obj937_onTap_runningActionsCount = 0;
} else if (window.obj937_onTap_runningActionsCount == 0) {
	obj937_onTap_actionGroup2();
}
	}
}



















};
obj937_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj937_onTap_activeActionGroupIndex = -1;
		$("#obj937").trigger("obj937_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 937) {
				console.warn("de-queueing event obj937." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj937").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj937_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj937 
hide_941();
function hide_941() {
	var selector = "#obj937";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj937_onTap_runningActionsCount = obj937_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj937_onTap_runningActionsCount = window.obj937_onTap_runningActionsCount - 1;
if (window.obj937_onTap_runningActionsCount < 0) {
	window.obj937_onTap_runningActionsCount = 0;
} else if (window.obj937_onTap_runningActionsCount == 0) {
	obj937_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_941(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj937_onTap_runningActionsCount = window.obj937_onTap_runningActionsCount - 1;
if (window.obj937_onTap_runningActionsCount < 0) {
	window.obj937_onTap_runningActionsCount = 0;
} else if (window.obj937_onTap_runningActionsCount == 0) {
	obj937_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj937_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj937_onTap_activeActionGroupIndex = -1;
		$("#obj937").trigger("obj937_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 937) {
				console.warn("de-queueing event obj937." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj937").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj937_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj921
(function(){
	window.obj937_onTap_runningActionsCount = obj937_onTap_runningActionsCount + 1;

	var selector = "#obj921";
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
					window.obj937_onTap_runningActionsCount = window.obj937_onTap_runningActionsCount - 1;
if (window.obj937_onTap_runningActionsCount < 0) {
	window.obj937_onTap_runningActionsCount = 0;
} else if (window.obj937_onTap_runningActionsCount == 0) {
	obj937_onTap_actionGroup4();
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
				window.obj937_onTap_runningActionsCount = window.obj937_onTap_runningActionsCount - 1;
if (window.obj937_onTap_runningActionsCount < 0) {
	window.obj937_onTap_runningActionsCount = 0;
} else if (window.obj937_onTap_runningActionsCount == 0) {
	obj937_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj937_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj937_onTap_activeActionGroupIndex = -1;
		$("#obj937").trigger("obj937_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 937) {
				console.warn("de-queueing event obj937." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj937").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj937_onTap_activeActionGroupIndex = 4;
	























};
obj921_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj921_onTap_activeActionGroupIndex = -1;
		$("#obj921").trigger("obj921_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 921) {
				console.warn("de-queueing event obj921." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj921").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj921_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2316 
hide_924();
function hide_924() {
	var selector = "#obj2316";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj921_onTap_runningActionsCount = obj921_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj921_onTap_runningActionsCount = window.obj921_onTap_runningActionsCount - 1;
if (window.obj921_onTap_runningActionsCount < 0) {
	window.obj921_onTap_runningActionsCount = 0;
} else if (window.obj921_onTap_runningActionsCount == 0) {
	obj921_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_924(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj921_onTap_runningActionsCount = window.obj921_onTap_runningActionsCount - 1;
if (window.obj921_onTap_runningActionsCount < 0) {
	window.obj921_onTap_runningActionsCount = 0;
} else if (window.obj921_onTap_runningActionsCount == 0) {
	obj921_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj921 
hide_925();
function hide_925() {
	var selector = "#obj921";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj921_onTap_runningActionsCount = obj921_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj921_onTap_runningActionsCount = window.obj921_onTap_runningActionsCount - 1;
if (window.obj921_onTap_runningActionsCount < 0) {
	window.obj921_onTap_runningActionsCount = 0;
} else if (window.obj921_onTap_runningActionsCount == 0) {
	obj921_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_925(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj921_onTap_runningActionsCount = window.obj921_onTap_runningActionsCount - 1;
if (window.obj921_onTap_runningActionsCount < 0) {
	window.obj921_onTap_runningActionsCount = 0;
} else if (window.obj921_onTap_runningActionsCount == 0) {
	obj921_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj937
(function(){
	window.obj921_onTap_runningActionsCount = obj921_onTap_runningActionsCount + 1;

	var selector = "#obj937";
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
					window.obj921_onTap_runningActionsCount = window.obj921_onTap_runningActionsCount - 1;
if (window.obj921_onTap_runningActionsCount < 0) {
	window.obj921_onTap_runningActionsCount = 0;
} else if (window.obj921_onTap_runningActionsCount == 0) {
	obj921_onTap_actionGroup1();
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
				window.obj921_onTap_runningActionsCount = window.obj921_onTap_runningActionsCount - 1;
if (window.obj921_onTap_runningActionsCount < 0) {
	window.obj921_onTap_runningActionsCount = 0;
} else if (window.obj921_onTap_runningActionsCount == 0) {
	obj921_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2316 
stopMovie_923();
function stopMovie_923() {
	window.obj921_onTap_runningActionsCount = obj921_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2316")[0];
	myVideo.pause();
	window.obj921_onTap_runningActionsCount = window.obj921_onTap_runningActionsCount - 1;
if (window.obj921_onTap_runningActionsCount < 0) {
	window.obj921_onTap_runningActionsCount = 0;
} else if (window.obj921_onTap_runningActionsCount == 0) {
	obj921_onTap_actionGroup1();
}
}


















};
obj921_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj921_onTap_activeActionGroupIndex = -1;
		$("#obj921").trigger("obj921_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 921) {
				console.warn("de-queueing event obj921." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj921").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj921_onTap_activeActionGroupIndex = 1;
	























};
obj943_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj943_onTap_activeActionGroupIndex = -1;
		$("#obj943").trigger("obj943_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 943) {
				console.warn("de-queueing event obj943." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj943").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj943_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj919 
hide_945();
function hide_945() {
	var selector = "#obj919";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj943_onTap_runningActionsCount = obj943_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj943_onTap_runningActionsCount = window.obj943_onTap_runningActionsCount - 1;
if (window.obj943_onTap_runningActionsCount < 0) {
	window.obj943_onTap_runningActionsCount = 0;
} else if (window.obj943_onTap_runningActionsCount == 0) {
	obj943_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_945(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj943_onTap_runningActionsCount = window.obj943_onTap_runningActionsCount - 1;
if (window.obj943_onTap_runningActionsCount < 0) {
	window.obj943_onTap_runningActionsCount = 0;
} else if (window.obj943_onTap_runningActionsCount == 0) {
	obj943_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj943 
hide_946();
function hide_946() {
	var selector = "#obj943";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj943_onTap_runningActionsCount = obj943_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj943_onTap_runningActionsCount = window.obj943_onTap_runningActionsCount - 1;
if (window.obj943_onTap_runningActionsCount < 0) {
	window.obj943_onTap_runningActionsCount = 0;
} else if (window.obj943_onTap_runningActionsCount == 0) {
	obj943_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_946(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj943_onTap_runningActionsCount = window.obj943_onTap_runningActionsCount - 1;
if (window.obj943_onTap_runningActionsCount < 0) {
	window.obj943_onTap_runningActionsCount = 0;
} else if (window.obj943_onTap_runningActionsCount == 0) {
	obj943_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj4234
(function(){
	window.obj943_onTap_runningActionsCount = obj943_onTap_runningActionsCount + 1;

	var selector = "#obj4234";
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
					window.obj943_onTap_runningActionsCount = window.obj943_onTap_runningActionsCount - 1;
if (window.obj943_onTap_runningActionsCount < 0) {
	window.obj943_onTap_runningActionsCount = 0;
} else if (window.obj943_onTap_runningActionsCount == 0) {
	obj943_onTap_actionGroup1();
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
				window.obj943_onTap_runningActionsCount = window.obj943_onTap_runningActionsCount - 1;
if (window.obj943_onTap_runningActionsCount < 0) {
	window.obj943_onTap_runningActionsCount = 0;
} else if (window.obj943_onTap_runningActionsCount == 0) {
	obj943_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj943_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj943_onTap_activeActionGroupIndex = -1;
		$("#obj943").trigger("obj943_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 943) {
				console.warn("de-queueing event obj943." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj943").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj943_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj931
(function(){
	window.obj943_onTap_runningActionsCount = obj943_onTap_runningActionsCount + 1;

	var selector = "#obj931";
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
					window.obj943_onTap_runningActionsCount = window.obj943_onTap_runningActionsCount - 1;
if (window.obj943_onTap_runningActionsCount < 0) {
	window.obj943_onTap_runningActionsCount = 0;
} else if (window.obj943_onTap_runningActionsCount == 0) {
	obj943_onTap_actionGroup2();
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
				window.obj943_onTap_runningActionsCount = window.obj943_onTap_runningActionsCount - 1;
if (window.obj943_onTap_runningActionsCount < 0) {
	window.obj943_onTap_runningActionsCount = 0;
} else if (window.obj943_onTap_runningActionsCount == 0) {
	obj943_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj943_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj943_onTap_activeActionGroupIndex = -1;
		$("#obj943").trigger("obj943_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 943) {
				console.warn("de-queueing event obj943." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj943").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj943_onTap_activeActionGroupIndex = 2;
	























};
obj2283_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2283_onTap_activeActionGroupIndex = -1;
		$("#obj2283").trigger("obj2283_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2283) {
				console.warn("de-queueing event obj2283." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2283").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2283_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2285();
function goToPage_2285() {
	window.obj2283_onTap_runningActionsCount = obj2283_onTap_runningActionsCount + 1;
	$("#anchor54")[0].click();
	window.obj2283_onTap_runningActionsCount = window.obj2283_onTap_runningActionsCount - 1;
if (window.obj2283_onTap_runningActionsCount < 0) {
	window.obj2283_onTap_runningActionsCount = 0;
} else if (window.obj2283_onTap_runningActionsCount == 0) {
	obj2283_onTap_actionGroup1();
}
}






















};
obj2283_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2283_onTap_activeActionGroupIndex = -1;
		$("#obj2283").trigger("obj2283_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2283) {
				console.warn("de-queueing event obj2283." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2283").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2283_onTap_activeActionGroupIndex = 1;
	























};
obj905_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj905_onTap_activeActionGroupIndex = -1;
		$("#obj905").trigger("obj905_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 905) {
				console.warn("de-queueing event obj905." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj905").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj905_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_907();
function goToPage_907() {
	window.obj905_onTap_runningActionsCount = obj905_onTap_runningActionsCount + 1;
	$("#anchor55")[0].click();
	window.obj905_onTap_runningActionsCount = window.obj905_onTap_runningActionsCount - 1;
if (window.obj905_onTap_runningActionsCount < 0) {
	window.obj905_onTap_runningActionsCount = 0;
} else if (window.obj905_onTap_runningActionsCount == 0) {
	obj905_onTap_actionGroup1();
}
}






















};
obj905_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj905_onTap_activeActionGroupIndex = -1;
		$("#obj905").trigger("obj905_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 905) {
				console.warn("de-queueing event obj905." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj905").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj905_onTap_activeActionGroupIndex = 1;
	























};
obj931_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj931_onTap_activeActionGroupIndex = -1;
		$("#obj931").trigger("obj931_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 931) {
				console.warn("de-queueing event obj931." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj931").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj931_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj4234 
hide_933();
function hide_933() {
	var selector = "#obj4234";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj931_onTap_runningActionsCount = obj931_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj931_onTap_runningActionsCount = window.obj931_onTap_runningActionsCount - 1;
if (window.obj931_onTap_runningActionsCount < 0) {
	window.obj931_onTap_runningActionsCount = 0;
} else if (window.obj931_onTap_runningActionsCount == 0) {
	obj931_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_933(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj931_onTap_runningActionsCount = window.obj931_onTap_runningActionsCount - 1;
if (window.obj931_onTap_runningActionsCount < 0) {
	window.obj931_onTap_runningActionsCount = 0;
} else if (window.obj931_onTap_runningActionsCount == 0) {
	obj931_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj931_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj931_onTap_activeActionGroupIndex = -1;
		$("#obj931").trigger("obj931_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 931) {
				console.warn("de-queueing event obj931." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj931").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj931_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj931 
hide_935();
function hide_935() {
	var selector = "#obj931";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj931_onTap_runningActionsCount = obj931_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj931_onTap_runningActionsCount = window.obj931_onTap_runningActionsCount - 1;
if (window.obj931_onTap_runningActionsCount < 0) {
	window.obj931_onTap_runningActionsCount = 0;
} else if (window.obj931_onTap_runningActionsCount == 0) {
	obj931_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_935(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj931_onTap_runningActionsCount = window.obj931_onTap_runningActionsCount - 1;
if (window.obj931_onTap_runningActionsCount < 0) {
	window.obj931_onTap_runningActionsCount = 0;
} else if (window.obj931_onTap_runningActionsCount == 0) {
	obj931_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj919
(function(){
	window.obj931_onTap_runningActionsCount = obj931_onTap_runningActionsCount + 1;

	var selector = "#obj919";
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
					window.obj931_onTap_runningActionsCount = window.obj931_onTap_runningActionsCount - 1;
if (window.obj931_onTap_runningActionsCount < 0) {
	window.obj931_onTap_runningActionsCount = 0;
} else if (window.obj931_onTap_runningActionsCount == 0) {
	obj931_onTap_actionGroup2();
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
				window.obj931_onTap_runningActionsCount = window.obj931_onTap_runningActionsCount - 1;
if (window.obj931_onTap_runningActionsCount < 0) {
	window.obj931_onTap_runningActionsCount = 0;
} else if (window.obj931_onTap_runningActionsCount == 0) {
	obj931_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj931_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj931_onTap_activeActionGroupIndex = -1;
		$("#obj931").trigger("obj931_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 931) {
				console.warn("de-queueing event obj931." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj931").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj931_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj943
(function(){
	window.obj931_onTap_runningActionsCount = obj931_onTap_runningActionsCount + 1;

	var selector = "#obj943";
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
					window.obj931_onTap_runningActionsCount = window.obj931_onTap_runningActionsCount - 1;
if (window.obj931_onTap_runningActionsCount < 0) {
	window.obj931_onTap_runningActionsCount = 0;
} else if (window.obj931_onTap_runningActionsCount == 0) {
	obj931_onTap_actionGroup3();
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
				window.obj931_onTap_runningActionsCount = window.obj931_onTap_runningActionsCount - 1;
if (window.obj931_onTap_runningActionsCount < 0) {
	window.obj931_onTap_runningActionsCount = 0;
} else if (window.obj931_onTap_runningActionsCount == 0) {
	obj931_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj931_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj931_onTap_activeActionGroupIndex = -1;
		$("#obj931").trigger("obj931_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 931) {
				console.warn("de-queueing event obj931." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj931").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj931_onTap_activeActionGroupIndex = 3;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		































































/*
 *
 *   obj914: Event Touch Down
 *
 */
$("#obj914").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj914_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj914_onTap is still running");
	return;
}
var obj914_onTap_runningActionsCount = 0;
var obj914_onTap_loopCount = 0;
obj914_onTap_actionGroup0();
});










/*
 *
 *   obj928: Event Touch Down
 *
 */
$("#obj928").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj928_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj928_onTap is still running");
	return;
}
var obj928_onTap_runningActionsCount = 0;
var obj928_onTap_loopCount = 0;
obj928_onTap_actionGroup0();
});




















/*
 *
 *   obj937: Event Touch Down
 *
 */
$("#obj937").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj937_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj937_onTap is still running");
	return;
}
var obj937_onTap_runningActionsCount = 0;
var obj937_onTap_loopCount = 0;
obj937_onTap_actionGroup0();
});










/*
 *
 *   obj921: Event Touch Down
 *
 */
$("#obj921").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj921_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj921_onTap is still running");
	return;
}
var obj921_onTap_runningActionsCount = 0;
var obj921_onTap_loopCount = 0;
obj921_onTap_actionGroup0();
});










/*
 *
 *   obj943: Event Touch Down
 *
 */
$("#obj943").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj943_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj943_onTap is still running");
	return;
}
var obj943_onTap_runningActionsCount = 0;
var obj943_onTap_loopCount = 0;
obj943_onTap_actionGroup0();
});










/*
 *
 *   obj2283: Event Touch Down
 *
 */
$("#obj2283").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2283_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2283_onTap is still running");
	return;
}
var obj2283_onTap_runningActionsCount = 0;
var obj2283_onTap_loopCount = 0;
obj2283_onTap_actionGroup0();
});










/*
 *
 *   obj905: Event Touch Down
 *
 */
$("#obj905").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj905_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj905_onTap is still running");
	return;
}
var obj905_onTap_runningActionsCount = 0;
var obj905_onTap_loopCount = 0;
obj905_onTap_actionGroup0();
});










/*
 *
 *   obj931: Event Touch Down
 *
 */
$("#obj931").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj931_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj931_onTap is still running");
	return;
}
var obj931_onTap_runningActionsCount = 0;
var obj931_onTap_loopCount = 0;
obj931_onTap_actionGroup0();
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
	
$("#obj963").trigger('SCEventShow');
$("#obj2262").trigger('SCEventShow');
$("#obj919").trigger('SCEventShow');
$("#obj903").trigger('SCEventShow');
$("#obj914").trigger('SCEventShow');
$("#obj928").trigger('SCEventShow');
$("#obj911").trigger('SCEventShow');
$("#obj937").trigger('SCEventShow');
$("#obj921").trigger('SCEventShow');
$("#obj943").trigger('SCEventShow');
$("#obj2283").trigger('SCEventShow');
$("#obj905").trigger('SCEventShow');
	
});