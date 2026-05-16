pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 193;
pubcoder.page.title = pubcoder.page.title || "2";
pubcoder.page.number = pubcoder.page.number || 2;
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
var obj248_onTap_activeActionGroupIndex = -1;
var obj248_onTap_runningActionsCount = 0;
var obj248_onTap_loopCount = 0;
var obj245_onTap_activeActionGroupIndex = -1;
var obj245_onTap_runningActionsCount = 0;
var obj245_onTap_loopCount = 0;
var obj236_onTap_activeActionGroupIndex = -1;
var obj236_onTap_runningActionsCount = 0;
var obj236_onTap_loopCount = 0;
var obj215_onTap_activeActionGroupIndex = -1;
var obj215_onTap_runningActionsCount = 0;
var obj215_onTap_loopCount = 0;
var obj227_onTap_activeActionGroupIndex = -1;
var obj227_onTap_runningActionsCount = 0;
var obj227_onTap_loopCount = 0;
var obj224_onTap_activeActionGroupIndex = -1;
var obj224_onTap_runningActionsCount = 0;
var obj224_onTap_loopCount = 0;
var obj230_onTap_activeActionGroupIndex = -1;
var obj230_onTap_runningActionsCount = 0;
var obj230_onTap_loopCount = 0;
var obj209_onTap_activeActionGroupIndex = -1;
var obj209_onTap_runningActionsCount = 0;
var obj209_onTap_loopCount = 0;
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
		
obj248_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj248_onTap_activeActionGroupIndex = -1;
		$("#obj248").trigger("obj248_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 248) {
				console.warn("de-queueing event obj248." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj248").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj248_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_250();
function goToPage_250() {
	window.obj248_onTap_runningActionsCount = obj248_onTap_runningActionsCount + 1;
	$("#anchor24")[0].click();
	window.obj248_onTap_runningActionsCount = window.obj248_onTap_runningActionsCount - 1;
if (window.obj248_onTap_runningActionsCount < 0) {
	window.obj248_onTap_runningActionsCount = 0;
} else if (window.obj248_onTap_runningActionsCount == 0) {
	obj248_onTap_actionGroup1();
}
}






















};
obj248_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj248_onTap_activeActionGroupIndex = -1;
		$("#obj248").trigger("obj248_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 248) {
				console.warn("de-queueing event obj248." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj248").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj248_onTap_activeActionGroupIndex = 1;
	























};
obj245_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj245_onTap_activeActionGroupIndex = -1;
		$("#obj245").trigger("obj245_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 245) {
				console.warn("de-queueing event obj245." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj245").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj245_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_247();
function goToPage_247() {
	window.obj245_onTap_runningActionsCount = obj245_onTap_runningActionsCount + 1;
	$("#anchor25")[0].click();
	window.obj245_onTap_runningActionsCount = window.obj245_onTap_runningActionsCount - 1;
if (window.obj245_onTap_runningActionsCount < 0) {
	window.obj245_onTap_runningActionsCount = 0;
} else if (window.obj245_onTap_runningActionsCount == 0) {
	obj245_onTap_actionGroup1();
}
}






















};
obj245_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj245_onTap_activeActionGroupIndex = -1;
		$("#obj245").trigger("obj245_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 245) {
				console.warn("de-queueing event obj245." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj245").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj245_onTap_activeActionGroupIndex = 1;
	























};
obj236_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj236_onTap_activeActionGroupIndex = -1;
		$("#obj236").trigger("obj236_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 236) {
				console.warn("de-queueing event obj236." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj236").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj236_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2301
(function(){
	window.obj236_onTap_runningActionsCount = obj236_onTap_runningActionsCount + 1;

	var selector = "#obj2301";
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
					window.obj236_onTap_runningActionsCount = window.obj236_onTap_runningActionsCount - 1;
if (window.obj236_onTap_runningActionsCount < 0) {
	window.obj236_onTap_runningActionsCount = 0;
} else if (window.obj236_onTap_runningActionsCount == 0) {
	obj236_onTap_actionGroup1();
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
				window.obj236_onTap_runningActionsCount = window.obj236_onTap_runningActionsCount - 1;
if (window.obj236_onTap_runningActionsCount < 0) {
	window.obj236_onTap_runningActionsCount = 0;
} else if (window.obj236_onTap_runningActionsCount == 0) {
	obj236_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj236_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj236_onTap_activeActionGroupIndex = -1;
		$("#obj236").trigger("obj236_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 236) {
				console.warn("de-queueing event obj236." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj236").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj236_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2301 
playMovie_239();
function playMovie_239() {
	window.obj236_onTap_runningActionsCount = obj236_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2301")[0];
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
		    window.obj236_onTap_runningActionsCount = window.obj236_onTap_runningActionsCount - 1;
if (window.obj236_onTap_runningActionsCount < 0) {
	window.obj236_onTap_runningActionsCount = 0;
} else if (window.obj236_onTap_runningActionsCount == 0) {
	obj236_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj236_onTap_runningActionsCount = window.obj236_onTap_runningActionsCount - 1;
if (window.obj236_onTap_runningActionsCount < 0) {
	window.obj236_onTap_runningActionsCount = 0;
} else if (window.obj236_onTap_runningActionsCount == 0) {
	obj236_onTap_actionGroup2();
}
	}
}



















};
obj236_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj236_onTap_activeActionGroupIndex = -1;
		$("#obj236").trigger("obj236_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 236) {
				console.warn("de-queueing event obj236." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj236").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj236_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj236 
hide_240();
function hide_240() {
	var selector = "#obj236";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj236_onTap_runningActionsCount = obj236_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj236_onTap_runningActionsCount = window.obj236_onTap_runningActionsCount - 1;
if (window.obj236_onTap_runningActionsCount < 0) {
	window.obj236_onTap_runningActionsCount = 0;
} else if (window.obj236_onTap_runningActionsCount == 0) {
	obj236_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_240(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj236_onTap_runningActionsCount = window.obj236_onTap_runningActionsCount - 1;
if (window.obj236_onTap_runningActionsCount < 0) {
	window.obj236_onTap_runningActionsCount = 0;
} else if (window.obj236_onTap_runningActionsCount == 0) {
	obj236_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj236_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj236_onTap_activeActionGroupIndex = -1;
		$("#obj236").trigger("obj236_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 236) {
				console.warn("de-queueing event obj236." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj236").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj236_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj215
(function(){
	window.obj236_onTap_runningActionsCount = obj236_onTap_runningActionsCount + 1;

	var selector = "#obj215";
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
					window.obj236_onTap_runningActionsCount = window.obj236_onTap_runningActionsCount - 1;
if (window.obj236_onTap_runningActionsCount < 0) {
	window.obj236_onTap_runningActionsCount = 0;
} else if (window.obj236_onTap_runningActionsCount == 0) {
	obj236_onTap_actionGroup4();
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
				window.obj236_onTap_runningActionsCount = window.obj236_onTap_runningActionsCount - 1;
if (window.obj236_onTap_runningActionsCount < 0) {
	window.obj236_onTap_runningActionsCount = 0;
} else if (window.obj236_onTap_runningActionsCount == 0) {
	obj236_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj236_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj236_onTap_activeActionGroupIndex = -1;
		$("#obj236").trigger("obj236_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 236) {
				console.warn("de-queueing event obj236." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj236").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj236_onTap_activeActionGroupIndex = 4;
	























};
obj215_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj215_onTap_activeActionGroupIndex = -1;
		$("#obj215").trigger("obj215_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 215) {
				console.warn("de-queueing event obj215." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj215").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj215_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2301 
hide_218();
function hide_218() {
	var selector = "#obj2301";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj215_onTap_runningActionsCount = obj215_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj215_onTap_runningActionsCount = window.obj215_onTap_runningActionsCount - 1;
if (window.obj215_onTap_runningActionsCount < 0) {
	window.obj215_onTap_runningActionsCount = 0;
} else if (window.obj215_onTap_runningActionsCount == 0) {
	obj215_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_218(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj215_onTap_runningActionsCount = window.obj215_onTap_runningActionsCount - 1;
if (window.obj215_onTap_runningActionsCount < 0) {
	window.obj215_onTap_runningActionsCount = 0;
} else if (window.obj215_onTap_runningActionsCount == 0) {
	obj215_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj215 
hide_219();
function hide_219() {
	var selector = "#obj215";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj215_onTap_runningActionsCount = obj215_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj215_onTap_runningActionsCount = window.obj215_onTap_runningActionsCount - 1;
if (window.obj215_onTap_runningActionsCount < 0) {
	window.obj215_onTap_runningActionsCount = 0;
} else if (window.obj215_onTap_runningActionsCount == 0) {
	obj215_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_219(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj215_onTap_runningActionsCount = window.obj215_onTap_runningActionsCount - 1;
if (window.obj215_onTap_runningActionsCount < 0) {
	window.obj215_onTap_runningActionsCount = 0;
} else if (window.obj215_onTap_runningActionsCount == 0) {
	obj215_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj236
(function(){
	window.obj215_onTap_runningActionsCount = obj215_onTap_runningActionsCount + 1;

	var selector = "#obj236";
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
					window.obj215_onTap_runningActionsCount = window.obj215_onTap_runningActionsCount - 1;
if (window.obj215_onTap_runningActionsCount < 0) {
	window.obj215_onTap_runningActionsCount = 0;
} else if (window.obj215_onTap_runningActionsCount == 0) {
	obj215_onTap_actionGroup1();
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
				window.obj215_onTap_runningActionsCount = window.obj215_onTap_runningActionsCount - 1;
if (window.obj215_onTap_runningActionsCount < 0) {
	window.obj215_onTap_runningActionsCount = 0;
} else if (window.obj215_onTap_runningActionsCount == 0) {
	obj215_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2301 
stopMovie_217();
function stopMovie_217() {
	window.obj215_onTap_runningActionsCount = obj215_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2301")[0];
	myVideo.pause();
	window.obj215_onTap_runningActionsCount = window.obj215_onTap_runningActionsCount - 1;
if (window.obj215_onTap_runningActionsCount < 0) {
	window.obj215_onTap_runningActionsCount = 0;
} else if (window.obj215_onTap_runningActionsCount == 0) {
	obj215_onTap_actionGroup1();
}
}


















};
obj215_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj215_onTap_activeActionGroupIndex = -1;
		$("#obj215").trigger("obj215_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 215) {
				console.warn("de-queueing event obj215." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj215").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj215_onTap_activeActionGroupIndex = 1;
	























};
obj227_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj227_onTap_activeActionGroupIndex = -1;
		$("#obj227").trigger("obj227_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 227) {
				console.warn("de-queueing event obj227." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj227").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj227_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_229();
function goToPage_229() {
	window.obj227_onTap_runningActionsCount = obj227_onTap_runningActionsCount + 1;
	$("#anchor26")[0].click();
	window.obj227_onTap_runningActionsCount = window.obj227_onTap_runningActionsCount - 1;
if (window.obj227_onTap_runningActionsCount < 0) {
	window.obj227_onTap_runningActionsCount = 0;
} else if (window.obj227_onTap_runningActionsCount == 0) {
	obj227_onTap_actionGroup1();
}
}






















};
obj227_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj227_onTap_activeActionGroupIndex = -1;
		$("#obj227").trigger("obj227_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 227) {
				console.warn("de-queueing event obj227." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj227").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj227_onTap_activeActionGroupIndex = 1;
	























};
obj224_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj224_onTap_activeActionGroupIndex = -1;
		$("#obj224").trigger("obj224_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 224) {
				console.warn("de-queueing event obj224." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj224").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj224_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_226();
function goToPage_226() {
	window.obj224_onTap_runningActionsCount = obj224_onTap_runningActionsCount + 1;
	$("#anchor27")[0].click();
	window.obj224_onTap_runningActionsCount = window.obj224_onTap_runningActionsCount - 1;
if (window.obj224_onTap_runningActionsCount < 0) {
	window.obj224_onTap_runningActionsCount = 0;
} else if (window.obj224_onTap_runningActionsCount == 0) {
	obj224_onTap_actionGroup1();
}
}






















};
obj224_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj224_onTap_activeActionGroupIndex = -1;
		$("#obj224").trigger("obj224_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 224) {
				console.warn("de-queueing event obj224." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj224").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj224_onTap_activeActionGroupIndex = 1;
	























};
obj230_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj230_onTap_activeActionGroupIndex = -1;
		$("#obj230").trigger("obj230_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 230) {
				console.warn("de-queueing event obj230." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj230").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj230_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj266 
hide_232();
function hide_232() {
	var selector = "#obj266";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj230_onTap_runningActionsCount = obj230_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj230_onTap_runningActionsCount = window.obj230_onTap_runningActionsCount - 1;
if (window.obj230_onTap_runningActionsCount < 0) {
	window.obj230_onTap_runningActionsCount = 0;
} else if (window.obj230_onTap_runningActionsCount == 0) {
	obj230_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_232(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj230_onTap_runningActionsCount = window.obj230_onTap_runningActionsCount - 1;
if (window.obj230_onTap_runningActionsCount < 0) {
	window.obj230_onTap_runningActionsCount = 0;
} else if (window.obj230_onTap_runningActionsCount == 0) {
	obj230_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj230 
hide_235();
function hide_235() {
	var selector = "#obj230";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj230_onTap_runningActionsCount = obj230_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj230_onTap_runningActionsCount = window.obj230_onTap_runningActionsCount - 1;
if (window.obj230_onTap_runningActionsCount < 0) {
	window.obj230_onTap_runningActionsCount = 0;
} else if (window.obj230_onTap_runningActionsCount == 0) {
	obj230_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_235(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj230_onTap_runningActionsCount = window.obj230_onTap_runningActionsCount - 1;
if (window.obj230_onTap_runningActionsCount < 0) {
	window.obj230_onTap_runningActionsCount = 0;
} else if (window.obj230_onTap_runningActionsCount == 0) {
	obj230_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj4230
(function(){
	window.obj230_onTap_runningActionsCount = obj230_onTap_runningActionsCount + 1;

	var selector = "#obj4230";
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
					window.obj230_onTap_runningActionsCount = window.obj230_onTap_runningActionsCount - 1;
if (window.obj230_onTap_runningActionsCount < 0) {
	window.obj230_onTap_runningActionsCount = 0;
} else if (window.obj230_onTap_runningActionsCount == 0) {
	obj230_onTap_actionGroup1();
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
				window.obj230_onTap_runningActionsCount = window.obj230_onTap_runningActionsCount - 1;
if (window.obj230_onTap_runningActionsCount < 0) {
	window.obj230_onTap_runningActionsCount = 0;
} else if (window.obj230_onTap_runningActionsCount == 0) {
	obj230_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj230_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj230_onTap_activeActionGroupIndex = -1;
		$("#obj230").trigger("obj230_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 230) {
				console.warn("de-queueing event obj230." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj230").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj230_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj209
(function(){
	window.obj230_onTap_runningActionsCount = obj230_onTap_runningActionsCount + 1;

	var selector = "#obj209";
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
					window.obj230_onTap_runningActionsCount = window.obj230_onTap_runningActionsCount - 1;
if (window.obj230_onTap_runningActionsCount < 0) {
	window.obj230_onTap_runningActionsCount = 0;
} else if (window.obj230_onTap_runningActionsCount == 0) {
	obj230_onTap_actionGroup2();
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
				window.obj230_onTap_runningActionsCount = window.obj230_onTap_runningActionsCount - 1;
if (window.obj230_onTap_runningActionsCount < 0) {
	window.obj230_onTap_runningActionsCount = 0;
} else if (window.obj230_onTap_runningActionsCount == 0) {
	obj230_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj230_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj230_onTap_activeActionGroupIndex = -1;
		$("#obj230").trigger("obj230_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 230) {
				console.warn("de-queueing event obj230." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj230").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj230_onTap_activeActionGroupIndex = 2;
	























};
obj209_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj209_onTap_activeActionGroupIndex = -1;
		$("#obj209").trigger("obj209_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 209) {
				console.warn("de-queueing event obj209." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj209").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj209_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj4230 
hide_211();
function hide_211() {
	var selector = "#obj4230";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj209_onTap_runningActionsCount = obj209_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj209_onTap_runningActionsCount = window.obj209_onTap_runningActionsCount - 1;
if (window.obj209_onTap_runningActionsCount < 0) {
	window.obj209_onTap_runningActionsCount = 0;
} else if (window.obj209_onTap_runningActionsCount == 0) {
	obj209_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_211(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj209_onTap_runningActionsCount = window.obj209_onTap_runningActionsCount - 1;
if (window.obj209_onTap_runningActionsCount < 0) {
	window.obj209_onTap_runningActionsCount = 0;
} else if (window.obj209_onTap_runningActionsCount == 0) {
	obj209_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj209_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj209_onTap_activeActionGroupIndex = -1;
		$("#obj209").trigger("obj209_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 209) {
				console.warn("de-queueing event obj209." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj209").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj209_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj209 
hide_213();
function hide_213() {
	var selector = "#obj209";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj209_onTap_runningActionsCount = obj209_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj209_onTap_runningActionsCount = window.obj209_onTap_runningActionsCount - 1;
if (window.obj209_onTap_runningActionsCount < 0) {
	window.obj209_onTap_runningActionsCount = 0;
} else if (window.obj209_onTap_runningActionsCount == 0) {
	obj209_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_213(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj209_onTap_runningActionsCount = window.obj209_onTap_runningActionsCount - 1;
if (window.obj209_onTap_runningActionsCount < 0) {
	window.obj209_onTap_runningActionsCount = 0;
} else if (window.obj209_onTap_runningActionsCount == 0) {
	obj209_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj266
(function(){
	window.obj209_onTap_runningActionsCount = obj209_onTap_runningActionsCount + 1;

	var selector = "#obj266";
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
					window.obj209_onTap_runningActionsCount = window.obj209_onTap_runningActionsCount - 1;
if (window.obj209_onTap_runningActionsCount < 0) {
	window.obj209_onTap_runningActionsCount = 0;
} else if (window.obj209_onTap_runningActionsCount == 0) {
	obj209_onTap_actionGroup2();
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
				window.obj209_onTap_runningActionsCount = window.obj209_onTap_runningActionsCount - 1;
if (window.obj209_onTap_runningActionsCount < 0) {
	window.obj209_onTap_runningActionsCount = 0;
} else if (window.obj209_onTap_runningActionsCount == 0) {
	obj209_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj209_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj209_onTap_activeActionGroupIndex = -1;
		$("#obj209").trigger("obj209_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 209) {
				console.warn("de-queueing event obj209." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj209").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj209_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj230
(function(){
	window.obj209_onTap_runningActionsCount = obj209_onTap_runningActionsCount + 1;

	var selector = "#obj230";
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
					window.obj209_onTap_runningActionsCount = window.obj209_onTap_runningActionsCount - 1;
if (window.obj209_onTap_runningActionsCount < 0) {
	window.obj209_onTap_runningActionsCount = 0;
} else if (window.obj209_onTap_runningActionsCount == 0) {
	obj209_onTap_actionGroup3();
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
				window.obj209_onTap_runningActionsCount = window.obj209_onTap_runningActionsCount - 1;
if (window.obj209_onTap_runningActionsCount < 0) {
	window.obj209_onTap_runningActionsCount = 0;
} else if (window.obj209_onTap_runningActionsCount == 0) {
	obj209_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj209_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj209_onTap_activeActionGroupIndex = -1;
		$("#obj209").trigger("obj209_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 209) {
				console.warn("de-queueing event obj209." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj209").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj209_onTap_activeActionGroupIndex = 3;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		































































/*
 *
 *   obj248: Event Touch Down
 *
 */
$("#obj248").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj248_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj248_onTap is still running");
	return;
}
var obj248_onTap_runningActionsCount = 0;
var obj248_onTap_loopCount = 0;
obj248_onTap_actionGroup0();
});










/*
 *
 *   obj245: Event Touch Down
 *
 */
$("#obj245").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj245_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj245_onTap is still running");
	return;
}
var obj245_onTap_runningActionsCount = 0;
var obj245_onTap_loopCount = 0;
obj245_onTap_actionGroup0();
});




















/*
 *
 *   obj236: Event Touch Down
 *
 */
$("#obj236").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj236_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj236_onTap is still running");
	return;
}
var obj236_onTap_runningActionsCount = 0;
var obj236_onTap_loopCount = 0;
obj236_onTap_actionGroup0();
});










/*
 *
 *   obj215: Event Touch Down
 *
 */
$("#obj215").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj215_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj215_onTap is still running");
	return;
}
var obj215_onTap_runningActionsCount = 0;
var obj215_onTap_loopCount = 0;
obj215_onTap_actionGroup0();
});










/*
 *
 *   obj227: Event Touch Down
 *
 */
$("#obj227").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj227_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj227_onTap is still running");
	return;
}
var obj227_onTap_runningActionsCount = 0;
var obj227_onTap_loopCount = 0;
obj227_onTap_actionGroup0();
});










/*
 *
 *   obj224: Event Touch Down
 *
 */
$("#obj224").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj224_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj224_onTap is still running");
	return;
}
var obj224_onTap_runningActionsCount = 0;
var obj224_onTap_loopCount = 0;
obj224_onTap_actionGroup0();
});










/*
 *
 *   obj230: Event Touch Down
 *
 */
$("#obj230").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj230_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj230_onTap is still running");
	return;
}
var obj230_onTap_runningActionsCount = 0;
var obj230_onTap_loopCount = 0;
obj230_onTap_actionGroup0();
});










/*
 *
 *   obj209: Event Touch Down
 *
 */
$("#obj209").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj209_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj209_onTap is still running");
	return;
}
var obj209_onTap_runningActionsCount = 0;
var obj209_onTap_loopCount = 0;
obj209_onTap_actionGroup0();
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
	
$("#obj261").trigger('SCEventShow');
$("#obj2254").trigger('SCEventShow');
$("#obj266").trigger('SCEventShow');
$("#obj222").trigger('SCEventShow');
$("#obj248").trigger('SCEventShow');
$("#obj245").trigger('SCEventShow');
$("#obj242").trigger('SCEventShow');
$("#obj236").trigger('SCEventShow');
$("#obj227").trigger('SCEventShow');
$("#obj224").trigger('SCEventShow');
$("#obj230").trigger('SCEventShow');
	
});