pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 1540;
pubcoder.page.title = pubcoder.page.title || "15";
pubcoder.page.number = pubcoder.page.number || 15;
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
var obj2222_onTap_activeActionGroupIndex = -1;
var obj2222_onTap_runningActionsCount = 0;
var obj2222_onTap_loopCount = 0;
var obj1581_onTap_activeActionGroupIndex = -1;
var obj1581_onTap_runningActionsCount = 0;
var obj1581_onTap_loopCount = 0;
var obj1578_onTap_activeActionGroupIndex = -1;
var obj1578_onTap_runningActionsCount = 0;
var obj1578_onTap_loopCount = 0;
var obj1569_onTap_activeActionGroupIndex = -1;
var obj1569_onTap_runningActionsCount = 0;
var obj1569_onTap_loopCount = 0;
var obj1562_onTap_activeActionGroupIndex = -1;
var obj1562_onTap_runningActionsCount = 0;
var obj1562_onTap_loopCount = 0;
var obj1559_onTap_activeActionGroupIndex = -1;
var obj1559_onTap_runningActionsCount = 0;
var obj1559_onTap_loopCount = 0;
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
		
obj2222_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2222_onTap_activeActionGroupIndex = -1;
		$("#obj2222").trigger("obj2222_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2222) {
				console.warn("de-queueing event obj2222." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2222").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2222_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2224();
function goToPage_2224() {
	window.obj2222_onTap_runningActionsCount = obj2222_onTap_runningActionsCount + 1;
	$("#anchor114")[0].click();
	window.obj2222_onTap_runningActionsCount = window.obj2222_onTap_runningActionsCount - 1;
if (window.obj2222_onTap_runningActionsCount < 0) {
	window.obj2222_onTap_runningActionsCount = 0;
} else if (window.obj2222_onTap_runningActionsCount == 0) {
	obj2222_onTap_actionGroup1();
}
}






















};
obj2222_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2222_onTap_activeActionGroupIndex = -1;
		$("#obj2222").trigger("obj2222_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2222) {
				console.warn("de-queueing event obj2222." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2222").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2222_onTap_activeActionGroupIndex = 1;
	























};
obj1581_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1581_onTap_activeActionGroupIndex = -1;
		$("#obj1581").trigger("obj1581_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1581) {
				console.warn("de-queueing event obj1581." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1581").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1581_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1583();
function goToPage_1583() {
	window.obj1581_onTap_runningActionsCount = obj1581_onTap_runningActionsCount + 1;
	$("#anchor115")[0].click();
	window.obj1581_onTap_runningActionsCount = window.obj1581_onTap_runningActionsCount - 1;
if (window.obj1581_onTap_runningActionsCount < 0) {
	window.obj1581_onTap_runningActionsCount = 0;
} else if (window.obj1581_onTap_runningActionsCount == 0) {
	obj1581_onTap_actionGroup1();
}
}






















};
obj1581_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1581_onTap_activeActionGroupIndex = -1;
		$("#obj1581").trigger("obj1581_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1581) {
				console.warn("de-queueing event obj1581." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1581").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1581_onTap_activeActionGroupIndex = 1;
	























};
obj1578_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1578_onTap_activeActionGroupIndex = -1;
		$("#obj1578").trigger("obj1578_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1578) {
				console.warn("de-queueing event obj1578." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1578").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1578_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1580();
function goToPage_1580() {
	window.obj1578_onTap_runningActionsCount = obj1578_onTap_runningActionsCount + 1;
	$("#anchor116")[0].click();
	window.obj1578_onTap_runningActionsCount = window.obj1578_onTap_runningActionsCount - 1;
if (window.obj1578_onTap_runningActionsCount < 0) {
	window.obj1578_onTap_runningActionsCount = 0;
} else if (window.obj1578_onTap_runningActionsCount == 0) {
	obj1578_onTap_actionGroup1();
}
}






















};
obj1578_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1578_onTap_activeActionGroupIndex = -1;
		$("#obj1578").trigger("obj1578_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1578) {
				console.warn("de-queueing event obj1578." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1578").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1578_onTap_activeActionGroupIndex = 1;
	























};
obj1569_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1569_onTap_activeActionGroupIndex = -1;
		$("#obj1569").trigger("obj1569_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1569) {
				console.warn("de-queueing event obj1569." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1569").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1569_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj3286
(function(){
	window.obj1569_onTap_runningActionsCount = obj1569_onTap_runningActionsCount + 1;

	var selector = "#obj3286";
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
					window.obj1569_onTap_runningActionsCount = window.obj1569_onTap_runningActionsCount - 1;
if (window.obj1569_onTap_runningActionsCount < 0) {
	window.obj1569_onTap_runningActionsCount = 0;
} else if (window.obj1569_onTap_runningActionsCount == 0) {
	obj1569_onTap_actionGroup1();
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
				window.obj1569_onTap_runningActionsCount = window.obj1569_onTap_runningActionsCount - 1;
if (window.obj1569_onTap_runningActionsCount < 0) {
	window.obj1569_onTap_runningActionsCount = 0;
} else if (window.obj1569_onTap_runningActionsCount == 0) {
	obj1569_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1569_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1569_onTap_activeActionGroupIndex = -1;
		$("#obj1569").trigger("obj1569_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1569) {
				console.warn("de-queueing event obj1569." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1569").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1569_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj3286 
playMovie_1572();
function playMovie_1572() {
	window.obj1569_onTap_runningActionsCount = obj1569_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3286")[0];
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
		    window.obj1569_onTap_runningActionsCount = window.obj1569_onTap_runningActionsCount - 1;
if (window.obj1569_onTap_runningActionsCount < 0) {
	window.obj1569_onTap_runningActionsCount = 0;
} else if (window.obj1569_onTap_runningActionsCount == 0) {
	obj1569_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1569_onTap_runningActionsCount = window.obj1569_onTap_runningActionsCount - 1;
if (window.obj1569_onTap_runningActionsCount < 0) {
	window.obj1569_onTap_runningActionsCount = 0;
} else if (window.obj1569_onTap_runningActionsCount == 0) {
	obj1569_onTap_actionGroup2();
}
	}
}



















};
obj1569_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1569_onTap_activeActionGroupIndex = -1;
		$("#obj1569").trigger("obj1569_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1569) {
				console.warn("de-queueing event obj1569." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1569").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1569_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1569 
hide_1573();
function hide_1573() {
	var selector = "#obj1569";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1569_onTap_runningActionsCount = obj1569_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1569_onTap_runningActionsCount = window.obj1569_onTap_runningActionsCount - 1;
if (window.obj1569_onTap_runningActionsCount < 0) {
	window.obj1569_onTap_runningActionsCount = 0;
} else if (window.obj1569_onTap_runningActionsCount == 0) {
	obj1569_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1573(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1569_onTap_runningActionsCount = window.obj1569_onTap_runningActionsCount - 1;
if (window.obj1569_onTap_runningActionsCount < 0) {
	window.obj1569_onTap_runningActionsCount = 0;
} else if (window.obj1569_onTap_runningActionsCount == 0) {
	obj1569_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1569_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1569_onTap_activeActionGroupIndex = -1;
		$("#obj1569").trigger("obj1569_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1569) {
				console.warn("de-queueing event obj1569." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1569").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1569_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1562
(function(){
	window.obj1569_onTap_runningActionsCount = obj1569_onTap_runningActionsCount + 1;

	var selector = "#obj1562";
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
					window.obj1569_onTap_runningActionsCount = window.obj1569_onTap_runningActionsCount - 1;
if (window.obj1569_onTap_runningActionsCount < 0) {
	window.obj1569_onTap_runningActionsCount = 0;
} else if (window.obj1569_onTap_runningActionsCount == 0) {
	obj1569_onTap_actionGroup4();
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
				window.obj1569_onTap_runningActionsCount = window.obj1569_onTap_runningActionsCount - 1;
if (window.obj1569_onTap_runningActionsCount < 0) {
	window.obj1569_onTap_runningActionsCount = 0;
} else if (window.obj1569_onTap_runningActionsCount == 0) {
	obj1569_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1569_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1569_onTap_activeActionGroupIndex = -1;
		$("#obj1569").trigger("obj1569_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1569) {
				console.warn("de-queueing event obj1569." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1569").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1569_onTap_activeActionGroupIndex = 4;
	























};
obj1562_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1562_onTap_activeActionGroupIndex = -1;
		$("#obj1562").trigger("obj1562_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1562) {
				console.warn("de-queueing event obj1562." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1562").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1562_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj3286 
hide_1565();
function hide_1565() {
	var selector = "#obj3286";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1562_onTap_runningActionsCount = obj1562_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1562_onTap_runningActionsCount = window.obj1562_onTap_runningActionsCount - 1;
if (window.obj1562_onTap_runningActionsCount < 0) {
	window.obj1562_onTap_runningActionsCount = 0;
} else if (window.obj1562_onTap_runningActionsCount == 0) {
	obj1562_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1565(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1562_onTap_runningActionsCount = window.obj1562_onTap_runningActionsCount - 1;
if (window.obj1562_onTap_runningActionsCount < 0) {
	window.obj1562_onTap_runningActionsCount = 0;
} else if (window.obj1562_onTap_runningActionsCount == 0) {
	obj1562_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1562 
hide_1566();
function hide_1566() {
	var selector = "#obj1562";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1562_onTap_runningActionsCount = obj1562_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1562_onTap_runningActionsCount = window.obj1562_onTap_runningActionsCount - 1;
if (window.obj1562_onTap_runningActionsCount < 0) {
	window.obj1562_onTap_runningActionsCount = 0;
} else if (window.obj1562_onTap_runningActionsCount == 0) {
	obj1562_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1566(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1562_onTap_runningActionsCount = window.obj1562_onTap_runningActionsCount - 1;
if (window.obj1562_onTap_runningActionsCount < 0) {
	window.obj1562_onTap_runningActionsCount = 0;
} else if (window.obj1562_onTap_runningActionsCount == 0) {
	obj1562_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1569
(function(){
	window.obj1562_onTap_runningActionsCount = obj1562_onTap_runningActionsCount + 1;

	var selector = "#obj1569";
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
					window.obj1562_onTap_runningActionsCount = window.obj1562_onTap_runningActionsCount - 1;
if (window.obj1562_onTap_runningActionsCount < 0) {
	window.obj1562_onTap_runningActionsCount = 0;
} else if (window.obj1562_onTap_runningActionsCount == 0) {
	obj1562_onTap_actionGroup1();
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
				window.obj1562_onTap_runningActionsCount = window.obj1562_onTap_runningActionsCount - 1;
if (window.obj1562_onTap_runningActionsCount < 0) {
	window.obj1562_onTap_runningActionsCount = 0;
} else if (window.obj1562_onTap_runningActionsCount == 0) {
	obj1562_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj3286 
stopMovie_1564();
function stopMovie_1564() {
	window.obj1562_onTap_runningActionsCount = obj1562_onTap_runningActionsCount + 1;
	var myVideo = $("#obj3286")[0];
	myVideo.pause();
	window.obj1562_onTap_runningActionsCount = window.obj1562_onTap_runningActionsCount - 1;
if (window.obj1562_onTap_runningActionsCount < 0) {
	window.obj1562_onTap_runningActionsCount = 0;
} else if (window.obj1562_onTap_runningActionsCount == 0) {
	obj1562_onTap_actionGroup1();
}
}


















};
obj1562_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1562_onTap_activeActionGroupIndex = -1;
		$("#obj1562").trigger("obj1562_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1562) {
				console.warn("de-queueing event obj1562." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1562").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1562_onTap_activeActionGroupIndex = 1;
	























};
obj1559_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1559_onTap_activeActionGroupIndex = -1;
		$("#obj1559").trigger("obj1559_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1559) {
				console.warn("de-queueing event obj1559." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1559").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1559_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1561();
function goToPage_1561() {
	window.obj1559_onTap_runningActionsCount = obj1559_onTap_runningActionsCount + 1;
	$("#anchor117")[0].click();
	window.obj1559_onTap_runningActionsCount = window.obj1559_onTap_runningActionsCount - 1;
if (window.obj1559_onTap_runningActionsCount < 0) {
	window.obj1559_onTap_runningActionsCount = 0;
} else if (window.obj1559_onTap_runningActionsCount == 0) {
	obj1559_onTap_actionGroup1();
}
}






















};
obj1559_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1559_onTap_activeActionGroupIndex = -1;
		$("#obj1559").trigger("obj1559_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1559) {
				console.warn("de-queueing event obj1559." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1559").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1559_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

































/*
 *
 *   obj2222: Event Touch Down
 *
 */
$("#obj2222").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2222_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2222_onTap is still running");
	return;
}
var obj2222_onTap_runningActionsCount = 0;
var obj2222_onTap_loopCount = 0;
obj2222_onTap_actionGroup0();
});




















/*
 *
 *   obj1581: Event Touch Down
 *
 */
$("#obj1581").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1581_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1581_onTap is still running");
	return;
}
var obj1581_onTap_runningActionsCount = 0;
var obj1581_onTap_loopCount = 0;
obj1581_onTap_actionGroup0();
});










/*
 *
 *   obj1578: Event Touch Down
 *
 */
$("#obj1578").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1578_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1578_onTap is still running");
	return;
}
var obj1578_onTap_runningActionsCount = 0;
var obj1578_onTap_loopCount = 0;
obj1578_onTap_actionGroup0();
});










/*
 *
 *   obj1569: Event Touch Down
 *
 */
$("#obj1569").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1569_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1569_onTap is still running");
	return;
}
var obj1569_onTap_runningActionsCount = 0;
var obj1569_onTap_loopCount = 0;
obj1569_onTap_actionGroup0();
});










/*
 *
 *   obj1562: Event Touch Down
 *
 */
$("#obj1562").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1562_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1562_onTap is still running");
	return;
}
var obj1562_onTap_runningActionsCount = 0;
var obj1562_onTap_loopCount = 0;
obj1562_onTap_actionGroup0();
});




















/*
 *
 *   obj1559: Event Touch Down
 *
 */
$("#obj1559").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1559_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1559_onTap is still running");
	return;
}
var obj1559_onTap_runningActionsCount = 0;
var obj1559_onTap_loopCount = 0;
obj1559_onTap_actionGroup0();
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
	
$("#obj1599").trigger('SCEventShow');
$("#obj1601").trigger('SCEventShow');
$("#obj2222").trigger('SCEventShow');
$("#obj1557").trigger('SCEventShow');
$("#obj1581").trigger('SCEventShow');
$("#obj1578").trigger('SCEventShow');
$("#obj1569").trigger('SCEventShow');
$("#obj1575").trigger('SCEventShow');
$("#obj1559").trigger('SCEventShow');
	
});