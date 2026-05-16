pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 2;
pubcoder.page.title = pubcoder.page.title || "1";
pubcoder.page.number = pubcoder.page.number || 1;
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
var obj15_onTap_activeActionGroupIndex = -1;
var obj15_onTap_runningActionsCount = 0;
var obj15_onTap_loopCount = 0;
var obj39_onTap_activeActionGroupIndex = -1;
var obj39_onTap_runningActionsCount = 0;
var obj39_onTap_loopCount = 0;
var obj21_onTap_activeActionGroupIndex = -1;
var obj21_onTap_runningActionsCount = 0;
var obj21_onTap_loopCount = 0;
var obj27_onTap_activeActionGroupIndex = -1;
var obj27_onTap_runningActionsCount = 0;
var obj27_onTap_loopCount = 0;
var obj46_onTap_activeActionGroupIndex = -1;
var obj46_onTap_runningActionsCount = 0;
var obj46_onTap_loopCount = 0;
var obj30_onTap_activeActionGroupIndex = -1;
var obj30_onTap_runningActionsCount = 0;
var obj30_onTap_loopCount = 0;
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
		
obj15_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj15_onTap_activeActionGroupIndex = -1;
		$("#obj15").trigger("obj15_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 15) {
				console.warn("de-queueing event obj15." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj15").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj15_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2249
(function(){
	window.obj15_onTap_runningActionsCount = obj15_onTap_runningActionsCount + 1;

	var selector = "#obj2249";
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
					window.obj15_onTap_runningActionsCount = window.obj15_onTap_runningActionsCount - 1;
if (window.obj15_onTap_runningActionsCount < 0) {
	window.obj15_onTap_runningActionsCount = 0;
} else if (window.obj15_onTap_runningActionsCount == 0) {
	obj15_onTap_actionGroup1();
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
				window.obj15_onTap_runningActionsCount = window.obj15_onTap_runningActionsCount - 1;
if (window.obj15_onTap_runningActionsCount < 0) {
	window.obj15_onTap_runningActionsCount = 0;
} else if (window.obj15_onTap_runningActionsCount == 0) {
	obj15_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj15_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj15_onTap_activeActionGroupIndex = -1;
		$("#obj15").trigger("obj15_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 15) {
				console.warn("de-queueing event obj15." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj15").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj15_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2249 
playMovie_18();
function playMovie_18() {
	window.obj15_onTap_runningActionsCount = obj15_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2249")[0];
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
		    window.obj15_onTap_runningActionsCount = window.obj15_onTap_runningActionsCount - 1;
if (window.obj15_onTap_runningActionsCount < 0) {
	window.obj15_onTap_runningActionsCount = 0;
} else if (window.obj15_onTap_runningActionsCount == 0) {
	obj15_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj15_onTap_runningActionsCount = window.obj15_onTap_runningActionsCount - 1;
if (window.obj15_onTap_runningActionsCount < 0) {
	window.obj15_onTap_runningActionsCount = 0;
} else if (window.obj15_onTap_runningActionsCount == 0) {
	obj15_onTap_actionGroup2();
}
	}
}



















};
obj15_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj15_onTap_activeActionGroupIndex = -1;
		$("#obj15").trigger("obj15_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 15) {
				console.warn("de-queueing event obj15." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj15").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj15_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj15 
hide_19();
function hide_19() {
	var selector = "#obj15";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj15_onTap_runningActionsCount = obj15_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj15_onTap_runningActionsCount = window.obj15_onTap_runningActionsCount - 1;
if (window.obj15_onTap_runningActionsCount < 0) {
	window.obj15_onTap_runningActionsCount = 0;
} else if (window.obj15_onTap_runningActionsCount == 0) {
	obj15_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_19(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj15_onTap_runningActionsCount = window.obj15_onTap_runningActionsCount - 1;
if (window.obj15_onTap_runningActionsCount < 0) {
	window.obj15_onTap_runningActionsCount = 0;
} else if (window.obj15_onTap_runningActionsCount == 0) {
	obj15_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj15_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj15_onTap_activeActionGroupIndex = -1;
		$("#obj15").trigger("obj15_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 15) {
				console.warn("de-queueing event obj15." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj15").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj15_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj39
(function(){
	window.obj15_onTap_runningActionsCount = obj15_onTap_runningActionsCount + 1;

	var selector = "#obj39";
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
					window.obj15_onTap_runningActionsCount = window.obj15_onTap_runningActionsCount - 1;
if (window.obj15_onTap_runningActionsCount < 0) {
	window.obj15_onTap_runningActionsCount = 0;
} else if (window.obj15_onTap_runningActionsCount == 0) {
	obj15_onTap_actionGroup4();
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
				window.obj15_onTap_runningActionsCount = window.obj15_onTap_runningActionsCount - 1;
if (window.obj15_onTap_runningActionsCount < 0) {
	window.obj15_onTap_runningActionsCount = 0;
} else if (window.obj15_onTap_runningActionsCount == 0) {
	obj15_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj15_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj15_onTap_activeActionGroupIndex = -1;
		$("#obj15").trigger("obj15_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 15) {
				console.warn("de-queueing event obj15." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj15").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj15_onTap_activeActionGroupIndex = 4;
	























};
obj39_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj39_onTap_activeActionGroupIndex = -1;
		$("#obj39").trigger("obj39_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 39) {
				console.warn("de-queueing event obj39." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj39").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj39_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2249 
hide_42();
function hide_42() {
	var selector = "#obj2249";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj39_onTap_runningActionsCount = obj39_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj39_onTap_runningActionsCount = window.obj39_onTap_runningActionsCount - 1;
if (window.obj39_onTap_runningActionsCount < 0) {
	window.obj39_onTap_runningActionsCount = 0;
} else if (window.obj39_onTap_runningActionsCount == 0) {
	obj39_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_42(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj39_onTap_runningActionsCount = window.obj39_onTap_runningActionsCount - 1;
if (window.obj39_onTap_runningActionsCount < 0) {
	window.obj39_onTap_runningActionsCount = 0;
} else if (window.obj39_onTap_runningActionsCount == 0) {
	obj39_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj39 
hide_43();
function hide_43() {
	var selector = "#obj39";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj39_onTap_runningActionsCount = obj39_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj39_onTap_runningActionsCount = window.obj39_onTap_runningActionsCount - 1;
if (window.obj39_onTap_runningActionsCount < 0) {
	window.obj39_onTap_runningActionsCount = 0;
} else if (window.obj39_onTap_runningActionsCount == 0) {
	obj39_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_43(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj39_onTap_runningActionsCount = window.obj39_onTap_runningActionsCount - 1;
if (window.obj39_onTap_runningActionsCount < 0) {
	window.obj39_onTap_runningActionsCount = 0;
} else if (window.obj39_onTap_runningActionsCount == 0) {
	obj39_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj15
(function(){
	window.obj39_onTap_runningActionsCount = obj39_onTap_runningActionsCount + 1;

	var selector = "#obj15";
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
					window.obj39_onTap_runningActionsCount = window.obj39_onTap_runningActionsCount - 1;
if (window.obj39_onTap_runningActionsCount < 0) {
	window.obj39_onTap_runningActionsCount = 0;
} else if (window.obj39_onTap_runningActionsCount == 0) {
	obj39_onTap_actionGroup1();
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
				window.obj39_onTap_runningActionsCount = window.obj39_onTap_runningActionsCount - 1;
if (window.obj39_onTap_runningActionsCount < 0) {
	window.obj39_onTap_runningActionsCount = 0;
} else if (window.obj39_onTap_runningActionsCount == 0) {
	obj39_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2249 
stopMovie_41();
function stopMovie_41() {
	window.obj39_onTap_runningActionsCount = obj39_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2249")[0];
	myVideo.pause();
	window.obj39_onTap_runningActionsCount = window.obj39_onTap_runningActionsCount - 1;
if (window.obj39_onTap_runningActionsCount < 0) {
	window.obj39_onTap_runningActionsCount = 0;
} else if (window.obj39_onTap_runningActionsCount == 0) {
	obj39_onTap_actionGroup1();
}
}


















};
obj39_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj39_onTap_activeActionGroupIndex = -1;
		$("#obj39").trigger("obj39_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 39) {
				console.warn("de-queueing event obj39." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj39").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj39_onTap_activeActionGroupIndex = 1;
	























};
obj21_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj21_onTap_activeActionGroupIndex = -1;
		$("#obj21").trigger("obj21_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 21) {
				console.warn("de-queueing event obj21." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj21").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj21_onTap_activeActionGroupIndex = 0;
	

















//	action: Noop
noop_23();
function noop_23() {
	window.obj21_onTap_runningActionsCount = obj21_onTap_runningActionsCount + 1;
	setTimeout(function() {
		window.obj21_onTap_runningActionsCount = window.obj21_onTap_runningActionsCount - 1;
if (window.obj21_onTap_runningActionsCount < 0) {
	window.obj21_onTap_runningActionsCount = 0;
} else if (window.obj21_onTap_runningActionsCount == 0) {
	obj21_onTap_actionGroup1();
}
	}, 1);
}





};
obj21_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj21_onTap_activeActionGroupIndex = -1;
		$("#obj21").trigger("obj21_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 21) {
				console.warn("de-queueing event obj21." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj21").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj21_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj182
(function(){
	window.obj21_onTap_runningActionsCount = obj21_onTap_runningActionsCount + 1;

	var selector = "#obj182";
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
					window.obj21_onTap_runningActionsCount = window.obj21_onTap_runningActionsCount - 1;
if (window.obj21_onTap_runningActionsCount < 0) {
	window.obj21_onTap_runningActionsCount = 0;
} else if (window.obj21_onTap_runningActionsCount == 0) {
	obj21_onTap_actionGroup2();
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
				window.obj21_onTap_runningActionsCount = window.obj21_onTap_runningActionsCount - 1;
if (window.obj21_onTap_runningActionsCount < 0) {
	window.obj21_onTap_runningActionsCount = 0;
} else if (window.obj21_onTap_runningActionsCount == 0) {
	obj21_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj21_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj21_onTap_activeActionGroupIndex = -1;
		$("#obj21").trigger("obj21_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 21) {
				console.warn("de-queueing event obj21." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj21").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj21_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj184
(function(){
	window.obj21_onTap_runningActionsCount = obj21_onTap_runningActionsCount + 1;

	var selector = "#obj184";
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
					window.obj21_onTap_runningActionsCount = window.obj21_onTap_runningActionsCount - 1;
if (window.obj21_onTap_runningActionsCount < 0) {
	window.obj21_onTap_runningActionsCount = 0;
} else if (window.obj21_onTap_runningActionsCount == 0) {
	obj21_onTap_actionGroup3();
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
				window.obj21_onTap_runningActionsCount = window.obj21_onTap_runningActionsCount - 1;
if (window.obj21_onTap_runningActionsCount < 0) {
	window.obj21_onTap_runningActionsCount = 0;
} else if (window.obj21_onTap_runningActionsCount == 0) {
	obj21_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj21_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj21_onTap_activeActionGroupIndex = -1;
		$("#obj21").trigger("obj21_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 21) {
				console.warn("de-queueing event obj21." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj21").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj21_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj186
(function(){
	window.obj21_onTap_runningActionsCount = obj21_onTap_runningActionsCount + 1;

	var selector = "#obj186";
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
					window.obj21_onTap_runningActionsCount = window.obj21_onTap_runningActionsCount - 1;
if (window.obj21_onTap_runningActionsCount < 0) {
	window.obj21_onTap_runningActionsCount = 0;
} else if (window.obj21_onTap_runningActionsCount == 0) {
	obj21_onTap_actionGroup4();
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
				window.obj21_onTap_runningActionsCount = window.obj21_onTap_runningActionsCount - 1;
if (window.obj21_onTap_runningActionsCount < 0) {
	window.obj21_onTap_runningActionsCount = 0;
} else if (window.obj21_onTap_runningActionsCount == 0) {
	obj21_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj21_onTap_actionGroup4 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj21_onTap_activeActionGroupIndex = -1;
		$("#obj21").trigger("obj21_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 21) {
				console.warn("de-queueing event obj21." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj21").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj21_onTap_activeActionGroupIndex = 4;
	

//	action: show 
//	selector: #obj46
(function(){
	window.obj21_onTap_runningActionsCount = obj21_onTap_runningActionsCount + 1;

	var selector = "#obj46";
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
					window.obj21_onTap_runningActionsCount = window.obj21_onTap_runningActionsCount - 1;
if (window.obj21_onTap_runningActionsCount < 0) {
	window.obj21_onTap_runningActionsCount = 0;
} else if (window.obj21_onTap_runningActionsCount == 0) {
	obj21_onTap_actionGroup5();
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
				window.obj21_onTap_runningActionsCount = window.obj21_onTap_runningActionsCount - 1;
if (window.obj21_onTap_runningActionsCount < 0) {
	window.obj21_onTap_runningActionsCount = 0;
} else if (window.obj21_onTap_runningActionsCount == 0) {
	obj21_onTap_actionGroup5();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj21_onTap_actionGroup5 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj21_onTap_activeActionGroupIndex = -1;
		$("#obj21").trigger("obj21_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 21) {
				console.warn("de-queueing event obj21." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj21").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj21_onTap_activeActionGroupIndex = 5;
	























};
obj27_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj27_onTap_activeActionGroupIndex = -1;
		$("#obj27").trigger("obj27_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 27) {
				console.warn("de-queueing event obj27." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj27").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj27_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_29();
function goToPage_29() {
	window.obj27_onTap_runningActionsCount = obj27_onTap_runningActionsCount + 1;
	$("#anchor18")[0].click();
	window.obj27_onTap_runningActionsCount = window.obj27_onTap_runningActionsCount - 1;
if (window.obj27_onTap_runningActionsCount < 0) {
	window.obj27_onTap_runningActionsCount = 0;
} else if (window.obj27_onTap_runningActionsCount == 0) {
	obj27_onTap_actionGroup1();
}
}






















};
obj27_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj27_onTap_activeActionGroupIndex = -1;
		$("#obj27").trigger("obj27_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 27) {
				console.warn("de-queueing event obj27." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj27").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj27_onTap_activeActionGroupIndex = 1;
	























};
obj46_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj46_onTap_activeActionGroupIndex = -1;
		$("#obj46").trigger("obj46_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 46) {
				console.warn("de-queueing event obj46." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj46").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj46_onTap_activeActionGroupIndex = 0;
	

















//	action: Noop
noop_48();
function noop_48() {
	window.obj46_onTap_runningActionsCount = obj46_onTap_runningActionsCount + 1;
	setTimeout(function() {
		window.obj46_onTap_runningActionsCount = window.obj46_onTap_runningActionsCount - 1;
if (window.obj46_onTap_runningActionsCount < 0) {
	window.obj46_onTap_runningActionsCount = 0;
} else if (window.obj46_onTap_runningActionsCount == 0) {
	obj46_onTap_actionGroup1();
}
	}, 1);
}





};
obj46_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj46_onTap_activeActionGroupIndex = -1;
		$("#obj46").trigger("obj46_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 46) {
				console.warn("de-queueing event obj46." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj46").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj46_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj46 
hide_50();
function hide_50() {
	var selector = "#obj46";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj46_onTap_runningActionsCount = obj46_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj46_onTap_runningActionsCount = window.obj46_onTap_runningActionsCount - 1;
if (window.obj46_onTap_runningActionsCount < 0) {
	window.obj46_onTap_runningActionsCount = 0;
} else if (window.obj46_onTap_runningActionsCount == 0) {
	obj46_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_50(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj46_onTap_runningActionsCount = window.obj46_onTap_runningActionsCount - 1;
if (window.obj46_onTap_runningActionsCount < 0) {
	window.obj46_onTap_runningActionsCount = 0;
} else if (window.obj46_onTap_runningActionsCount == 0) {
	obj46_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
















//	action: Noop
noop_49();
function noop_49() {
	window.obj46_onTap_runningActionsCount = obj46_onTap_runningActionsCount + 1;
	setTimeout(function() {
		window.obj46_onTap_runningActionsCount = window.obj46_onTap_runningActionsCount - 1;
if (window.obj46_onTap_runningActionsCount < 0) {
	window.obj46_onTap_runningActionsCount = 0;
} else if (window.obj46_onTap_runningActionsCount == 0) {
	obj46_onTap_actionGroup2();
}
	}, 1);
}





};
obj46_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj46_onTap_activeActionGroupIndex = -1;
		$("#obj46").trigger("obj46_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 46) {
				console.warn("de-queueing event obj46." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj46").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj46_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj21
(function(){
	window.obj46_onTap_runningActionsCount = obj46_onTap_runningActionsCount + 1;

	var selector = "#obj21";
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
					window.obj46_onTap_runningActionsCount = window.obj46_onTap_runningActionsCount - 1;
if (window.obj46_onTap_runningActionsCount < 0) {
	window.obj46_onTap_runningActionsCount = 0;
} else if (window.obj46_onTap_runningActionsCount == 0) {
	obj46_onTap_actionGroup3();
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
				window.obj46_onTap_runningActionsCount = window.obj46_onTap_runningActionsCount - 1;
if (window.obj46_onTap_runningActionsCount < 0) {
	window.obj46_onTap_runningActionsCount = 0;
} else if (window.obj46_onTap_runningActionsCount == 0) {
	obj46_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj46_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj46_onTap_activeActionGroupIndex = -1;
		$("#obj46").trigger("obj46_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 46) {
				console.warn("de-queueing event obj46." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj46").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj46_onTap_activeActionGroupIndex = 3;
	























};
obj30_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj30_onTap_activeActionGroupIndex = -1;
		$("#obj30").trigger("obj30_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 30) {
				console.warn("de-queueing event obj30." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj30").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj30_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_32();
function goToPage_32() {
	window.obj30_onTap_runningActionsCount = obj30_onTap_runningActionsCount + 1;
	$("#anchor19")[0].click();
	window.obj30_onTap_runningActionsCount = window.obj30_onTap_runningActionsCount - 1;
if (window.obj30_onTap_runningActionsCount < 0) {
	window.obj30_onTap_runningActionsCount = 0;
} else if (window.obj30_onTap_runningActionsCount == 0) {
	obj30_onTap_actionGroup1();
}
}






















};
obj30_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj30_onTap_activeActionGroupIndex = -1;
		$("#obj30").trigger("obj30_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 30) {
				console.warn("de-queueing event obj30." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj30").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj30_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		





























































































/*
 *
 *   obj15: Event Touch Down
 *
 */
$("#obj15").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj15_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj15_onTap is still running");
	return;
}
var obj15_onTap_runningActionsCount = 0;
var obj15_onTap_loopCount = 0;
obj15_onTap_actionGroup0();
});










/*
 *
 *   obj39: Event Touch Down
 *
 */
$("#obj39").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj39_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj39_onTap is still running");
	return;
}
var obj39_onTap_runningActionsCount = 0;
var obj39_onTap_loopCount = 0;
obj39_onTap_actionGroup0();
});










/*
 *
 *   obj21: Event Touch Down
 *
 */
$("#obj21").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj21_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj21_onTap is still running");
	return;
}
var obj21_onTap_runningActionsCount = 0;
var obj21_onTap_loopCount = 0;
obj21_onTap_actionGroup0();
});










/*
 *
 *   obj27: Event Touch Down
 *
 */
$("#obj27").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj27_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj27_onTap is still running");
	return;
}
var obj27_onTap_runningActionsCount = 0;
var obj27_onTap_loopCount = 0;
obj27_onTap_actionGroup0();
});










/*
 *
 *   obj46: Event Touch Down
 *
 */
$("#obj46").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj46_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj46_onTap is still running");
	return;
}
var obj46_onTap_runningActionsCount = 0;
var obj46_onTap_loopCount = 0;
obj46_onTap_actionGroup0();
});










/*
 *
 *   obj30: Event Touch Down
 *
 */
$("#obj30").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj30_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj30_onTap is still running");
	return;
}
var obj30_onTap_runningActionsCount = 0;
var obj30_onTap_loopCount = 0;
obj30_onTap_actionGroup0();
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
	
$("#obj179").trigger('SCEventShow');
$("#obj2247").trigger('SCEventShow');
$("#obj188").trigger('SCEventShow');
$("#obj182").trigger('SCEventShow');
$("#obj184").trigger('SCEventShow');
$("#obj186").trigger('SCEventShow');
$("#obj4").trigger('SCEventShow');
$("#obj12").trigger('SCEventShow');
$("#obj15").trigger('SCEventShow');
$("#obj21").trigger('SCEventShow');
$("#obj27").trigger('SCEventShow');
$("#obj30").trigger('SCEventShow');
	
});