pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 1158;
pubcoder.page.title = pubcoder.page.title || "11";
pubcoder.page.number = pubcoder.page.number || 11;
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
var obj1218_onTap_activeActionGroupIndex = -1;
var obj1218_onTap_runningActionsCount = 0;
var obj1218_onTap_loopCount = 0;
var obj1215_onTap_activeActionGroupIndex = -1;
var obj1215_onTap_runningActionsCount = 0;
var obj1215_onTap_loopCount = 0;
var obj1206_onTap_activeActionGroupIndex = -1;
var obj1206_onTap_runningActionsCount = 0;
var obj1206_onTap_loopCount = 0;
var obj1199_onTap_activeActionGroupIndex = -1;
var obj1199_onTap_runningActionsCount = 0;
var obj1199_onTap_loopCount = 0;
var obj2298_onTap_activeActionGroupIndex = -1;
var obj2298_onTap_runningActionsCount = 0;
var obj2298_onTap_loopCount = 0;
var obj1181_onTap_activeActionGroupIndex = -1;
var obj1181_onTap_runningActionsCount = 0;
var obj1181_onTap_loopCount = 0;
var obj1193_onTap_activeActionGroupIndex = -1;
var obj1193_onTap_runningActionsCount = 0;
var obj1193_onTap_loopCount = 0;
var obj1187_onTap_activeActionGroupIndex = -1;
var obj1187_onTap_runningActionsCount = 0;
var obj1187_onTap_loopCount = 0;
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
		
obj1218_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1218_onTap_activeActionGroupIndex = -1;
		$("#obj1218").trigger("obj1218_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1218) {
				console.warn("de-queueing event obj1218." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1218").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1218_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1220();
function goToPage_1220() {
	window.obj1218_onTap_runningActionsCount = obj1218_onTap_runningActionsCount + 1;
	$("#anchor87")[0].click();
	window.obj1218_onTap_runningActionsCount = window.obj1218_onTap_runningActionsCount - 1;
if (window.obj1218_onTap_runningActionsCount < 0) {
	window.obj1218_onTap_runningActionsCount = 0;
} else if (window.obj1218_onTap_runningActionsCount == 0) {
	obj1218_onTap_actionGroup1();
}
}






















};
obj1218_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1218_onTap_activeActionGroupIndex = -1;
		$("#obj1218").trigger("obj1218_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1218) {
				console.warn("de-queueing event obj1218." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1218").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1218_onTap_activeActionGroupIndex = 1;
	























};
obj1215_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1215_onTap_activeActionGroupIndex = -1;
		$("#obj1215").trigger("obj1215_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1215) {
				console.warn("de-queueing event obj1215." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1215").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1215_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1217();
function goToPage_1217() {
	window.obj1215_onTap_runningActionsCount = obj1215_onTap_runningActionsCount + 1;
	$("#anchor88")[0].click();
	window.obj1215_onTap_runningActionsCount = window.obj1215_onTap_runningActionsCount - 1;
if (window.obj1215_onTap_runningActionsCount < 0) {
	window.obj1215_onTap_runningActionsCount = 0;
} else if (window.obj1215_onTap_runningActionsCount == 0) {
	obj1215_onTap_actionGroup1();
}
}






















};
obj1215_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1215_onTap_activeActionGroupIndex = -1;
		$("#obj1215").trigger("obj1215_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1215) {
				console.warn("de-queueing event obj1215." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1215").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1215_onTap_activeActionGroupIndex = 1;
	























};
obj1206_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1206_onTap_activeActionGroupIndex = -1;
		$("#obj1206").trigger("obj1206_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1206) {
				console.warn("de-queueing event obj1206." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1206").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1206_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2331
(function(){
	window.obj1206_onTap_runningActionsCount = obj1206_onTap_runningActionsCount + 1;

	var selector = "#obj2331";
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
					window.obj1206_onTap_runningActionsCount = window.obj1206_onTap_runningActionsCount - 1;
if (window.obj1206_onTap_runningActionsCount < 0) {
	window.obj1206_onTap_runningActionsCount = 0;
} else if (window.obj1206_onTap_runningActionsCount == 0) {
	obj1206_onTap_actionGroup1();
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
				window.obj1206_onTap_runningActionsCount = window.obj1206_onTap_runningActionsCount - 1;
if (window.obj1206_onTap_runningActionsCount < 0) {
	window.obj1206_onTap_runningActionsCount = 0;
} else if (window.obj1206_onTap_runningActionsCount == 0) {
	obj1206_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1206_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1206_onTap_activeActionGroupIndex = -1;
		$("#obj1206").trigger("obj1206_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1206) {
				console.warn("de-queueing event obj1206." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1206").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1206_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2331 
playMovie_1209();
function playMovie_1209() {
	window.obj1206_onTap_runningActionsCount = obj1206_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2331")[0];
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
		    window.obj1206_onTap_runningActionsCount = window.obj1206_onTap_runningActionsCount - 1;
if (window.obj1206_onTap_runningActionsCount < 0) {
	window.obj1206_onTap_runningActionsCount = 0;
} else if (window.obj1206_onTap_runningActionsCount == 0) {
	obj1206_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1206_onTap_runningActionsCount = window.obj1206_onTap_runningActionsCount - 1;
if (window.obj1206_onTap_runningActionsCount < 0) {
	window.obj1206_onTap_runningActionsCount = 0;
} else if (window.obj1206_onTap_runningActionsCount == 0) {
	obj1206_onTap_actionGroup2();
}
	}
}



















};
obj1206_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1206_onTap_activeActionGroupIndex = -1;
		$("#obj1206").trigger("obj1206_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1206) {
				console.warn("de-queueing event obj1206." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1206").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1206_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1206 
hide_1210();
function hide_1210() {
	var selector = "#obj1206";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1206_onTap_runningActionsCount = obj1206_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1206_onTap_runningActionsCount = window.obj1206_onTap_runningActionsCount - 1;
if (window.obj1206_onTap_runningActionsCount < 0) {
	window.obj1206_onTap_runningActionsCount = 0;
} else if (window.obj1206_onTap_runningActionsCount == 0) {
	obj1206_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1210(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1206_onTap_runningActionsCount = window.obj1206_onTap_runningActionsCount - 1;
if (window.obj1206_onTap_runningActionsCount < 0) {
	window.obj1206_onTap_runningActionsCount = 0;
} else if (window.obj1206_onTap_runningActionsCount == 0) {
	obj1206_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1206_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1206_onTap_activeActionGroupIndex = -1;
		$("#obj1206").trigger("obj1206_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1206) {
				console.warn("de-queueing event obj1206." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1206").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1206_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1199
(function(){
	window.obj1206_onTap_runningActionsCount = obj1206_onTap_runningActionsCount + 1;

	var selector = "#obj1199";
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
					window.obj1206_onTap_runningActionsCount = window.obj1206_onTap_runningActionsCount - 1;
if (window.obj1206_onTap_runningActionsCount < 0) {
	window.obj1206_onTap_runningActionsCount = 0;
} else if (window.obj1206_onTap_runningActionsCount == 0) {
	obj1206_onTap_actionGroup4();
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
				window.obj1206_onTap_runningActionsCount = window.obj1206_onTap_runningActionsCount - 1;
if (window.obj1206_onTap_runningActionsCount < 0) {
	window.obj1206_onTap_runningActionsCount = 0;
} else if (window.obj1206_onTap_runningActionsCount == 0) {
	obj1206_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1206_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1206_onTap_activeActionGroupIndex = -1;
		$("#obj1206").trigger("obj1206_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1206) {
				console.warn("de-queueing event obj1206." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1206").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1206_onTap_activeActionGroupIndex = 4;
	























};
obj1199_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1199_onTap_activeActionGroupIndex = -1;
		$("#obj1199").trigger("obj1199_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1199) {
				console.warn("de-queueing event obj1199." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1199").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1199_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2331 
hide_1202();
function hide_1202() {
	var selector = "#obj2331";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1199_onTap_runningActionsCount = obj1199_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1199_onTap_runningActionsCount = window.obj1199_onTap_runningActionsCount - 1;
if (window.obj1199_onTap_runningActionsCount < 0) {
	window.obj1199_onTap_runningActionsCount = 0;
} else if (window.obj1199_onTap_runningActionsCount == 0) {
	obj1199_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1202(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1199_onTap_runningActionsCount = window.obj1199_onTap_runningActionsCount - 1;
if (window.obj1199_onTap_runningActionsCount < 0) {
	window.obj1199_onTap_runningActionsCount = 0;
} else if (window.obj1199_onTap_runningActionsCount == 0) {
	obj1199_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1199 
hide_1203();
function hide_1203() {
	var selector = "#obj1199";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1199_onTap_runningActionsCount = obj1199_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1199_onTap_runningActionsCount = window.obj1199_onTap_runningActionsCount - 1;
if (window.obj1199_onTap_runningActionsCount < 0) {
	window.obj1199_onTap_runningActionsCount = 0;
} else if (window.obj1199_onTap_runningActionsCount == 0) {
	obj1199_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1203(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1199_onTap_runningActionsCount = window.obj1199_onTap_runningActionsCount - 1;
if (window.obj1199_onTap_runningActionsCount < 0) {
	window.obj1199_onTap_runningActionsCount = 0;
} else if (window.obj1199_onTap_runningActionsCount == 0) {
	obj1199_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1206
(function(){
	window.obj1199_onTap_runningActionsCount = obj1199_onTap_runningActionsCount + 1;

	var selector = "#obj1206";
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
					window.obj1199_onTap_runningActionsCount = window.obj1199_onTap_runningActionsCount - 1;
if (window.obj1199_onTap_runningActionsCount < 0) {
	window.obj1199_onTap_runningActionsCount = 0;
} else if (window.obj1199_onTap_runningActionsCount == 0) {
	obj1199_onTap_actionGroup1();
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
				window.obj1199_onTap_runningActionsCount = window.obj1199_onTap_runningActionsCount - 1;
if (window.obj1199_onTap_runningActionsCount < 0) {
	window.obj1199_onTap_runningActionsCount = 0;
} else if (window.obj1199_onTap_runningActionsCount == 0) {
	obj1199_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2331 
stopMovie_1201();
function stopMovie_1201() {
	window.obj1199_onTap_runningActionsCount = obj1199_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2331")[0];
	myVideo.pause();
	window.obj1199_onTap_runningActionsCount = window.obj1199_onTap_runningActionsCount - 1;
if (window.obj1199_onTap_runningActionsCount < 0) {
	window.obj1199_onTap_runningActionsCount = 0;
} else if (window.obj1199_onTap_runningActionsCount == 0) {
	obj1199_onTap_actionGroup1();
}
}


















};
obj1199_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1199_onTap_activeActionGroupIndex = -1;
		$("#obj1199").trigger("obj1199_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1199) {
				console.warn("de-queueing event obj1199." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1199").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1199_onTap_activeActionGroupIndex = 1;
	























};
obj2298_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2298_onTap_activeActionGroupIndex = -1;
		$("#obj2298").trigger("obj2298_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2298) {
				console.warn("de-queueing event obj2298." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2298").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2298_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2300();
function goToPage_2300() {
	window.obj2298_onTap_runningActionsCount = obj2298_onTap_runningActionsCount + 1;
	$("#anchor89")[0].click();
	window.obj2298_onTap_runningActionsCount = window.obj2298_onTap_runningActionsCount - 1;
if (window.obj2298_onTap_runningActionsCount < 0) {
	window.obj2298_onTap_runningActionsCount = 0;
} else if (window.obj2298_onTap_runningActionsCount == 0) {
	obj2298_onTap_actionGroup1();
}
}






















};
obj2298_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2298_onTap_activeActionGroupIndex = -1;
		$("#obj2298").trigger("obj2298_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2298) {
				console.warn("de-queueing event obj2298." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2298").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2298_onTap_activeActionGroupIndex = 1;
	























};
obj1181_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1181_onTap_activeActionGroupIndex = -1;
		$("#obj1181").trigger("obj1181_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1181) {
				console.warn("de-queueing event obj1181." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1181").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1181_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1183();
function goToPage_1183() {
	window.obj1181_onTap_runningActionsCount = obj1181_onTap_runningActionsCount + 1;
	$("#anchor90")[0].click();
	window.obj1181_onTap_runningActionsCount = window.obj1181_onTap_runningActionsCount - 1;
if (window.obj1181_onTap_runningActionsCount < 0) {
	window.obj1181_onTap_runningActionsCount = 0;
} else if (window.obj1181_onTap_runningActionsCount == 0) {
	obj1181_onTap_actionGroup1();
}
}






















};
obj1181_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1181_onTap_activeActionGroupIndex = -1;
		$("#obj1181").trigger("obj1181_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1181) {
				console.warn("de-queueing event obj1181." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1181").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1181_onTap_activeActionGroupIndex = 1;
	























};
obj1193_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1193_onTap_activeActionGroupIndex = -1;
		$("#obj1193").trigger("obj1193_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1193) {
				console.warn("de-queueing event obj1193." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1193").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1193_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1177 
hide_1195();
function hide_1195() {
	var selector = "#obj1177";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1193_onTap_runningActionsCount = obj1193_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1193_onTap_runningActionsCount = window.obj1193_onTap_runningActionsCount - 1;
if (window.obj1193_onTap_runningActionsCount < 0) {
	window.obj1193_onTap_runningActionsCount = 0;
} else if (window.obj1193_onTap_runningActionsCount == 0) {
	obj1193_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1195(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1193_onTap_runningActionsCount = window.obj1193_onTap_runningActionsCount - 1;
if (window.obj1193_onTap_runningActionsCount < 0) {
	window.obj1193_onTap_runningActionsCount = 0;
} else if (window.obj1193_onTap_runningActionsCount == 0) {
	obj1193_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1193 
hide_1196();
function hide_1196() {
	var selector = "#obj1193";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1193_onTap_runningActionsCount = obj1193_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1193_onTap_runningActionsCount = window.obj1193_onTap_runningActionsCount - 1;
if (window.obj1193_onTap_runningActionsCount < 0) {
	window.obj1193_onTap_runningActionsCount = 0;
} else if (window.obj1193_onTap_runningActionsCount == 0) {
	obj1193_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1196(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1193_onTap_runningActionsCount = window.obj1193_onTap_runningActionsCount - 1;
if (window.obj1193_onTap_runningActionsCount < 0) {
	window.obj1193_onTap_runningActionsCount = 0;
} else if (window.obj1193_onTap_runningActionsCount == 0) {
	obj1193_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1177
(function(){
	window.obj1193_onTap_runningActionsCount = obj1193_onTap_runningActionsCount + 1;

	var selector = "#obj1177";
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
					window.obj1193_onTap_runningActionsCount = window.obj1193_onTap_runningActionsCount - 1;
if (window.obj1193_onTap_runningActionsCount < 0) {
	window.obj1193_onTap_runningActionsCount = 0;
} else if (window.obj1193_onTap_runningActionsCount == 0) {
	obj1193_onTap_actionGroup1();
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
				window.obj1193_onTap_runningActionsCount = window.obj1193_onTap_runningActionsCount - 1;
if (window.obj1193_onTap_runningActionsCount < 0) {
	window.obj1193_onTap_runningActionsCount = 0;
} else if (window.obj1193_onTap_runningActionsCount == 0) {
	obj1193_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1193_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1193_onTap_activeActionGroupIndex = -1;
		$("#obj1193").trigger("obj1193_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1193) {
				console.warn("de-queueing event obj1193." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1193").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1193_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj1187
(function(){
	window.obj1193_onTap_runningActionsCount = obj1193_onTap_runningActionsCount + 1;

	var selector = "#obj1187";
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
					window.obj1193_onTap_runningActionsCount = window.obj1193_onTap_runningActionsCount - 1;
if (window.obj1193_onTap_runningActionsCount < 0) {
	window.obj1193_onTap_runningActionsCount = 0;
} else if (window.obj1193_onTap_runningActionsCount == 0) {
	obj1193_onTap_actionGroup2();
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
				window.obj1193_onTap_runningActionsCount = window.obj1193_onTap_runningActionsCount - 1;
if (window.obj1193_onTap_runningActionsCount < 0) {
	window.obj1193_onTap_runningActionsCount = 0;
} else if (window.obj1193_onTap_runningActionsCount == 0) {
	obj1193_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1193_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1193_onTap_activeActionGroupIndex = -1;
		$("#obj1193").trigger("obj1193_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1193) {
				console.warn("de-queueing event obj1193." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1193").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1193_onTap_activeActionGroupIndex = 2;
	























};
obj1187_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1187_onTap_activeActionGroupIndex = -1;
		$("#obj1187").trigger("obj1187_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1187) {
				console.warn("de-queueing event obj1187." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1187").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1187_onTap_activeActionGroupIndex = 0;
	

















//	action: Noop
noop_1189();
function noop_1189() {
	window.obj1187_onTap_runningActionsCount = obj1187_onTap_runningActionsCount + 1;
	setTimeout(function() {
		window.obj1187_onTap_runningActionsCount = window.obj1187_onTap_runningActionsCount - 1;
if (window.obj1187_onTap_runningActionsCount < 0) {
	window.obj1187_onTap_runningActionsCount = 0;
} else if (window.obj1187_onTap_runningActionsCount == 0) {
	obj1187_onTap_actionGroup1();
}
	}, 1);
}





};
obj1187_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1187_onTap_activeActionGroupIndex = -1;
		$("#obj1187").trigger("obj1187_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1187) {
				console.warn("de-queueing event obj1187." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1187").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1187_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj1187 
hide_1191();
function hide_1191() {
	var selector = "#obj1187";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1187_onTap_runningActionsCount = obj1187_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1187_onTap_runningActionsCount = window.obj1187_onTap_runningActionsCount - 1;
if (window.obj1187_onTap_runningActionsCount < 0) {
	window.obj1187_onTap_runningActionsCount = 0;
} else if (window.obj1187_onTap_runningActionsCount == 0) {
	obj1187_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1191(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1187_onTap_runningActionsCount = window.obj1187_onTap_runningActionsCount - 1;
if (window.obj1187_onTap_runningActionsCount < 0) {
	window.obj1187_onTap_runningActionsCount = 0;
} else if (window.obj1187_onTap_runningActionsCount == 0) {
	obj1187_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1177
(function(){
	window.obj1187_onTap_runningActionsCount = obj1187_onTap_runningActionsCount + 1;

	var selector = "#obj1177";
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
					window.obj1187_onTap_runningActionsCount = window.obj1187_onTap_runningActionsCount - 1;
if (window.obj1187_onTap_runningActionsCount < 0) {
	window.obj1187_onTap_runningActionsCount = 0;
} else if (window.obj1187_onTap_runningActionsCount == 0) {
	obj1187_onTap_actionGroup2();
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
				window.obj1187_onTap_runningActionsCount = window.obj1187_onTap_runningActionsCount - 1;
if (window.obj1187_onTap_runningActionsCount < 0) {
	window.obj1187_onTap_runningActionsCount = 0;
} else if (window.obj1187_onTap_runningActionsCount == 0) {
	obj1187_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1187_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1187_onTap_activeActionGroupIndex = -1;
		$("#obj1187").trigger("obj1187_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1187) {
				console.warn("de-queueing event obj1187." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1187").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1187_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj1193
(function(){
	window.obj1187_onTap_runningActionsCount = obj1187_onTap_runningActionsCount + 1;

	var selector = "#obj1193";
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
					window.obj1187_onTap_runningActionsCount = window.obj1187_onTap_runningActionsCount - 1;
if (window.obj1187_onTap_runningActionsCount < 0) {
	window.obj1187_onTap_runningActionsCount = 0;
} else if (window.obj1187_onTap_runningActionsCount == 0) {
	obj1187_onTap_actionGroup3();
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
				window.obj1187_onTap_runningActionsCount = window.obj1187_onTap_runningActionsCount - 1;
if (window.obj1187_onTap_runningActionsCount < 0) {
	window.obj1187_onTap_runningActionsCount = 0;
} else if (window.obj1187_onTap_runningActionsCount == 0) {
	obj1187_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1187_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1187_onTap_activeActionGroupIndex = -1;
		$("#obj1187").trigger("obj1187_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1187) {
				console.warn("de-queueing event obj1187." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1187").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1187_onTap_activeActionGroupIndex = 3;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		





















































/*
 *
 *   obj1218: Event Touch Down
 *
 */
$("#obj1218").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1218_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1218_onTap is still running");
	return;
}
var obj1218_onTap_runningActionsCount = 0;
var obj1218_onTap_loopCount = 0;
obj1218_onTap_actionGroup0();
});










/*
 *
 *   obj1215: Event Touch Down
 *
 */
$("#obj1215").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1215_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1215_onTap is still running");
	return;
}
var obj1215_onTap_runningActionsCount = 0;
var obj1215_onTap_loopCount = 0;
obj1215_onTap_actionGroup0();
});




















/*
 *
 *   obj1206: Event Touch Down
 *
 */
$("#obj1206").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1206_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1206_onTap is still running");
	return;
}
var obj1206_onTap_runningActionsCount = 0;
var obj1206_onTap_loopCount = 0;
obj1206_onTap_actionGroup0();
});










/*
 *
 *   obj1199: Event Touch Down
 *
 */
$("#obj1199").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1199_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1199_onTap is still running");
	return;
}
var obj1199_onTap_runningActionsCount = 0;
var obj1199_onTap_loopCount = 0;
obj1199_onTap_actionGroup0();
});










/*
 *
 *   obj2298: Event Touch Down
 *
 */
$("#obj2298").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2298_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2298_onTap is still running");
	return;
}
var obj2298_onTap_runningActionsCount = 0;
var obj2298_onTap_loopCount = 0;
obj2298_onTap_actionGroup0();
});










/*
 *
 *   obj1181: Event Touch Down
 *
 */
$("#obj1181").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1181_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1181_onTap is still running");
	return;
}
var obj1181_onTap_runningActionsCount = 0;
var obj1181_onTap_loopCount = 0;
obj1181_onTap_actionGroup0();
});










/*
 *
 *   obj1193: Event Touch Down
 *
 */
$("#obj1193").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1193_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1193_onTap is still running");
	return;
}
var obj1193_onTap_runningActionsCount = 0;
var obj1193_onTap_loopCount = 0;
obj1193_onTap_actionGroup0();
});










/*
 *
 *   obj1187: Event Touch Down
 *
 */
$("#obj1187").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1187_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1187_onTap is still running");
	return;
}
var obj1187_onTap_runningActionsCount = 0;
var obj1187_onTap_loopCount = 0;
obj1187_onTap_actionGroup0();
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
	
$("#obj1231").trigger('SCEventShow');
$("#obj2272").trigger('SCEventShow');
$("#obj1177").trigger('SCEventShow');
$("#obj1175").trigger('SCEventShow');
$("#obj1218").trigger('SCEventShow');
$("#obj1215").trigger('SCEventShow');
$("#obj1212").trigger('SCEventShow');
$("#obj1206").trigger('SCEventShow');
$("#obj1199").trigger('SCEventShow');
$("#obj2298").trigger('SCEventShow');
$("#obj1181").trigger('SCEventShow');
$("#obj1193").trigger('SCEventShow');
	
});