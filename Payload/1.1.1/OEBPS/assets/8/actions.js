pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 969;
pubcoder.page.title = pubcoder.page.title || "8";
pubcoder.page.number = pubcoder.page.number || 8;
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
var obj998_onTap_activeActionGroupIndex = -1;
var obj998_onTap_runningActionsCount = 0;
var obj998_onTap_loopCount = 0;
var obj1029_onTap_activeActionGroupIndex = -1;
var obj1029_onTap_runningActionsCount = 0;
var obj1029_onTap_loopCount = 0;
var obj1026_onTap_activeActionGroupIndex = -1;
var obj1026_onTap_runningActionsCount = 0;
var obj1026_onTap_loopCount = 0;
var obj1017_onTap_activeActionGroupIndex = -1;
var obj1017_onTap_runningActionsCount = 0;
var obj1017_onTap_loopCount = 0;
var obj1010_onTap_activeActionGroupIndex = -1;
var obj1010_onTap_runningActionsCount = 0;
var obj1010_onTap_loopCount = 0;
var obj1004_onTap_activeActionGroupIndex = -1;
var obj1004_onTap_runningActionsCount = 0;
var obj1004_onTap_loopCount = 0;
var obj2289_onTap_activeActionGroupIndex = -1;
var obj2289_onTap_runningActionsCount = 0;
var obj2289_onTap_loopCount = 0;
var obj992_onTap_activeActionGroupIndex = -1;
var obj992_onTap_runningActionsCount = 0;
var obj992_onTap_loopCount = 0;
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
		
obj998_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj998_onTap_activeActionGroupIndex = -1;
		$("#obj998").trigger("obj998_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 998) {
				console.warn("de-queueing event obj998." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj998").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj998_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj4236 
hide_1000();
function hide_1000() {
	var selector = "#obj4236";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj998_onTap_runningActionsCount = obj998_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj998_onTap_runningActionsCount = window.obj998_onTap_runningActionsCount - 1;
if (window.obj998_onTap_runningActionsCount < 0) {
	window.obj998_onTap_runningActionsCount = 0;
} else if (window.obj998_onTap_runningActionsCount == 0) {
	obj998_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1000(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj998_onTap_runningActionsCount = window.obj998_onTap_runningActionsCount - 1;
if (window.obj998_onTap_runningActionsCount < 0) {
	window.obj998_onTap_runningActionsCount = 0;
} else if (window.obj998_onTap_runningActionsCount == 0) {
	obj998_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj998_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj998_onTap_activeActionGroupIndex = -1;
		$("#obj998").trigger("obj998_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 998) {
				console.warn("de-queueing event obj998." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj998").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj998_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj998 
hide_1002();
function hide_1002() {
	var selector = "#obj998";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj998_onTap_runningActionsCount = obj998_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj998_onTap_runningActionsCount = window.obj998_onTap_runningActionsCount - 1;
if (window.obj998_onTap_runningActionsCount < 0) {
	window.obj998_onTap_runningActionsCount = 0;
} else if (window.obj998_onTap_runningActionsCount == 0) {
	obj998_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1002(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj998_onTap_runningActionsCount = window.obj998_onTap_runningActionsCount - 1;
if (window.obj998_onTap_runningActionsCount < 0) {
	window.obj998_onTap_runningActionsCount = 0;
} else if (window.obj998_onTap_runningActionsCount == 0) {
	obj998_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj988
(function(){
	window.obj998_onTap_runningActionsCount = obj998_onTap_runningActionsCount + 1;

	var selector = "#obj988";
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
					window.obj998_onTap_runningActionsCount = window.obj998_onTap_runningActionsCount - 1;
if (window.obj998_onTap_runningActionsCount < 0) {
	window.obj998_onTap_runningActionsCount = 0;
} else if (window.obj998_onTap_runningActionsCount == 0) {
	obj998_onTap_actionGroup2();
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
				window.obj998_onTap_runningActionsCount = window.obj998_onTap_runningActionsCount - 1;
if (window.obj998_onTap_runningActionsCount < 0) {
	window.obj998_onTap_runningActionsCount = 0;
} else if (window.obj998_onTap_runningActionsCount == 0) {
	obj998_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj998_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj998_onTap_activeActionGroupIndex = -1;
		$("#obj998").trigger("obj998_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 998) {
				console.warn("de-queueing event obj998." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj998").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj998_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj1004
(function(){
	window.obj998_onTap_runningActionsCount = obj998_onTap_runningActionsCount + 1;

	var selector = "#obj1004";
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
					window.obj998_onTap_runningActionsCount = window.obj998_onTap_runningActionsCount - 1;
if (window.obj998_onTap_runningActionsCount < 0) {
	window.obj998_onTap_runningActionsCount = 0;
} else if (window.obj998_onTap_runningActionsCount == 0) {
	obj998_onTap_actionGroup3();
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
				window.obj998_onTap_runningActionsCount = window.obj998_onTap_runningActionsCount - 1;
if (window.obj998_onTap_runningActionsCount < 0) {
	window.obj998_onTap_runningActionsCount = 0;
} else if (window.obj998_onTap_runningActionsCount == 0) {
	obj998_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj998_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj998_onTap_activeActionGroupIndex = -1;
		$("#obj998").trigger("obj998_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 998) {
				console.warn("de-queueing event obj998." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj998").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj998_onTap_activeActionGroupIndex = 3;
	























};
obj1029_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1029_onTap_activeActionGroupIndex = -1;
		$("#obj1029").trigger("obj1029_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1029) {
				console.warn("de-queueing event obj1029." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1029").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1029_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1031();
function goToPage_1031() {
	window.obj1029_onTap_runningActionsCount = obj1029_onTap_runningActionsCount + 1;
	$("#anchor66")[0].click();
	window.obj1029_onTap_runningActionsCount = window.obj1029_onTap_runningActionsCount - 1;
if (window.obj1029_onTap_runningActionsCount < 0) {
	window.obj1029_onTap_runningActionsCount = 0;
} else if (window.obj1029_onTap_runningActionsCount == 0) {
	obj1029_onTap_actionGroup1();
}
}






















};
obj1029_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1029_onTap_activeActionGroupIndex = -1;
		$("#obj1029").trigger("obj1029_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1029) {
				console.warn("de-queueing event obj1029." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1029").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1029_onTap_activeActionGroupIndex = 1;
	























};
obj1026_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1026_onTap_activeActionGroupIndex = -1;
		$("#obj1026").trigger("obj1026_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1026) {
				console.warn("de-queueing event obj1026." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1026").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1026_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1028();
function goToPage_1028() {
	window.obj1026_onTap_runningActionsCount = obj1026_onTap_runningActionsCount + 1;
	$("#anchor67")[0].click();
	window.obj1026_onTap_runningActionsCount = window.obj1026_onTap_runningActionsCount - 1;
if (window.obj1026_onTap_runningActionsCount < 0) {
	window.obj1026_onTap_runningActionsCount = 0;
} else if (window.obj1026_onTap_runningActionsCount == 0) {
	obj1026_onTap_actionGroup1();
}
}






















};
obj1026_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1026_onTap_activeActionGroupIndex = -1;
		$("#obj1026").trigger("obj1026_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1026) {
				console.warn("de-queueing event obj1026." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1026").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1026_onTap_activeActionGroupIndex = 1;
	























};
obj1017_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1017_onTap_activeActionGroupIndex = -1;
		$("#obj1017").trigger("obj1017_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1017) {
				console.warn("de-queueing event obj1017." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1017").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1017_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2322
(function(){
	window.obj1017_onTap_runningActionsCount = obj1017_onTap_runningActionsCount + 1;

	var selector = "#obj2322";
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
					window.obj1017_onTap_runningActionsCount = window.obj1017_onTap_runningActionsCount - 1;
if (window.obj1017_onTap_runningActionsCount < 0) {
	window.obj1017_onTap_runningActionsCount = 0;
} else if (window.obj1017_onTap_runningActionsCount == 0) {
	obj1017_onTap_actionGroup1();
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
				window.obj1017_onTap_runningActionsCount = window.obj1017_onTap_runningActionsCount - 1;
if (window.obj1017_onTap_runningActionsCount < 0) {
	window.obj1017_onTap_runningActionsCount = 0;
} else if (window.obj1017_onTap_runningActionsCount == 0) {
	obj1017_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1017_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1017_onTap_activeActionGroupIndex = -1;
		$("#obj1017").trigger("obj1017_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1017) {
				console.warn("de-queueing event obj1017." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1017").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1017_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2322 
playMovie_1020();
function playMovie_1020() {
	window.obj1017_onTap_runningActionsCount = obj1017_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2322")[0];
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
		    window.obj1017_onTap_runningActionsCount = window.obj1017_onTap_runningActionsCount - 1;
if (window.obj1017_onTap_runningActionsCount < 0) {
	window.obj1017_onTap_runningActionsCount = 0;
} else if (window.obj1017_onTap_runningActionsCount == 0) {
	obj1017_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1017_onTap_runningActionsCount = window.obj1017_onTap_runningActionsCount - 1;
if (window.obj1017_onTap_runningActionsCount < 0) {
	window.obj1017_onTap_runningActionsCount = 0;
} else if (window.obj1017_onTap_runningActionsCount == 0) {
	obj1017_onTap_actionGroup2();
}
	}
}



















};
obj1017_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1017_onTap_activeActionGroupIndex = -1;
		$("#obj1017").trigger("obj1017_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1017) {
				console.warn("de-queueing event obj1017." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1017").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1017_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1017 
hide_1021();
function hide_1021() {
	var selector = "#obj1017";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1017_onTap_runningActionsCount = obj1017_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1017_onTap_runningActionsCount = window.obj1017_onTap_runningActionsCount - 1;
if (window.obj1017_onTap_runningActionsCount < 0) {
	window.obj1017_onTap_runningActionsCount = 0;
} else if (window.obj1017_onTap_runningActionsCount == 0) {
	obj1017_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1021(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1017_onTap_runningActionsCount = window.obj1017_onTap_runningActionsCount - 1;
if (window.obj1017_onTap_runningActionsCount < 0) {
	window.obj1017_onTap_runningActionsCount = 0;
} else if (window.obj1017_onTap_runningActionsCount == 0) {
	obj1017_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1017_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1017_onTap_activeActionGroupIndex = -1;
		$("#obj1017").trigger("obj1017_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1017) {
				console.warn("de-queueing event obj1017." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1017").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1017_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1010
(function(){
	window.obj1017_onTap_runningActionsCount = obj1017_onTap_runningActionsCount + 1;

	var selector = "#obj1010";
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
					window.obj1017_onTap_runningActionsCount = window.obj1017_onTap_runningActionsCount - 1;
if (window.obj1017_onTap_runningActionsCount < 0) {
	window.obj1017_onTap_runningActionsCount = 0;
} else if (window.obj1017_onTap_runningActionsCount == 0) {
	obj1017_onTap_actionGroup4();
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
				window.obj1017_onTap_runningActionsCount = window.obj1017_onTap_runningActionsCount - 1;
if (window.obj1017_onTap_runningActionsCount < 0) {
	window.obj1017_onTap_runningActionsCount = 0;
} else if (window.obj1017_onTap_runningActionsCount == 0) {
	obj1017_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1017_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1017_onTap_activeActionGroupIndex = -1;
		$("#obj1017").trigger("obj1017_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1017) {
				console.warn("de-queueing event obj1017." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1017").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1017_onTap_activeActionGroupIndex = 4;
	























};
obj1010_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1010_onTap_activeActionGroupIndex = -1;
		$("#obj1010").trigger("obj1010_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1010) {
				console.warn("de-queueing event obj1010." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1010").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1010_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2322 
hide_1013();
function hide_1013() {
	var selector = "#obj2322";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1010_onTap_runningActionsCount = obj1010_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1010_onTap_runningActionsCount = window.obj1010_onTap_runningActionsCount - 1;
if (window.obj1010_onTap_runningActionsCount < 0) {
	window.obj1010_onTap_runningActionsCount = 0;
} else if (window.obj1010_onTap_runningActionsCount == 0) {
	obj1010_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1013(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1010_onTap_runningActionsCount = window.obj1010_onTap_runningActionsCount - 1;
if (window.obj1010_onTap_runningActionsCount < 0) {
	window.obj1010_onTap_runningActionsCount = 0;
} else if (window.obj1010_onTap_runningActionsCount == 0) {
	obj1010_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1010 
hide_1014();
function hide_1014() {
	var selector = "#obj1010";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1010_onTap_runningActionsCount = obj1010_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1010_onTap_runningActionsCount = window.obj1010_onTap_runningActionsCount - 1;
if (window.obj1010_onTap_runningActionsCount < 0) {
	window.obj1010_onTap_runningActionsCount = 0;
} else if (window.obj1010_onTap_runningActionsCount == 0) {
	obj1010_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1014(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1010_onTap_runningActionsCount = window.obj1010_onTap_runningActionsCount - 1;
if (window.obj1010_onTap_runningActionsCount < 0) {
	window.obj1010_onTap_runningActionsCount = 0;
} else if (window.obj1010_onTap_runningActionsCount == 0) {
	obj1010_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1017
(function(){
	window.obj1010_onTap_runningActionsCount = obj1010_onTap_runningActionsCount + 1;

	var selector = "#obj1017";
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
					window.obj1010_onTap_runningActionsCount = window.obj1010_onTap_runningActionsCount - 1;
if (window.obj1010_onTap_runningActionsCount < 0) {
	window.obj1010_onTap_runningActionsCount = 0;
} else if (window.obj1010_onTap_runningActionsCount == 0) {
	obj1010_onTap_actionGroup1();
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
				window.obj1010_onTap_runningActionsCount = window.obj1010_onTap_runningActionsCount - 1;
if (window.obj1010_onTap_runningActionsCount < 0) {
	window.obj1010_onTap_runningActionsCount = 0;
} else if (window.obj1010_onTap_runningActionsCount == 0) {
	obj1010_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2322 
stopMovie_1012();
function stopMovie_1012() {
	window.obj1010_onTap_runningActionsCount = obj1010_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2322")[0];
	myVideo.pause();
	window.obj1010_onTap_runningActionsCount = window.obj1010_onTap_runningActionsCount - 1;
if (window.obj1010_onTap_runningActionsCount < 0) {
	window.obj1010_onTap_runningActionsCount = 0;
} else if (window.obj1010_onTap_runningActionsCount == 0) {
	obj1010_onTap_actionGroup1();
}
}


















};
obj1010_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1010_onTap_activeActionGroupIndex = -1;
		$("#obj1010").trigger("obj1010_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1010) {
				console.warn("de-queueing event obj1010." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1010").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1010_onTap_activeActionGroupIndex = 1;
	























};
obj1004_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1004_onTap_activeActionGroupIndex = -1;
		$("#obj1004").trigger("obj1004_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1004) {
				console.warn("de-queueing event obj1004." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1004").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1004_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj988 
hide_1006();
function hide_1006() {
	var selector = "#obj988";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1004_onTap_runningActionsCount = obj1004_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1004_onTap_runningActionsCount = window.obj1004_onTap_runningActionsCount - 1;
if (window.obj1004_onTap_runningActionsCount < 0) {
	window.obj1004_onTap_runningActionsCount = 0;
} else if (window.obj1004_onTap_runningActionsCount == 0) {
	obj1004_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1006(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1004_onTap_runningActionsCount = window.obj1004_onTap_runningActionsCount - 1;
if (window.obj1004_onTap_runningActionsCount < 0) {
	window.obj1004_onTap_runningActionsCount = 0;
} else if (window.obj1004_onTap_runningActionsCount == 0) {
	obj1004_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1004 
hide_1007();
function hide_1007() {
	var selector = "#obj1004";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1004_onTap_runningActionsCount = obj1004_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1004_onTap_runningActionsCount = window.obj1004_onTap_runningActionsCount - 1;
if (window.obj1004_onTap_runningActionsCount < 0) {
	window.obj1004_onTap_runningActionsCount = 0;
} else if (window.obj1004_onTap_runningActionsCount == 0) {
	obj1004_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1007(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1004_onTap_runningActionsCount = window.obj1004_onTap_runningActionsCount - 1;
if (window.obj1004_onTap_runningActionsCount < 0) {
	window.obj1004_onTap_runningActionsCount = 0;
} else if (window.obj1004_onTap_runningActionsCount == 0) {
	obj1004_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj4236
(function(){
	window.obj1004_onTap_runningActionsCount = obj1004_onTap_runningActionsCount + 1;

	var selector = "#obj4236";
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
					window.obj1004_onTap_runningActionsCount = window.obj1004_onTap_runningActionsCount - 1;
if (window.obj1004_onTap_runningActionsCount < 0) {
	window.obj1004_onTap_runningActionsCount = 0;
} else if (window.obj1004_onTap_runningActionsCount == 0) {
	obj1004_onTap_actionGroup1();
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
				window.obj1004_onTap_runningActionsCount = window.obj1004_onTap_runningActionsCount - 1;
if (window.obj1004_onTap_runningActionsCount < 0) {
	window.obj1004_onTap_runningActionsCount = 0;
} else if (window.obj1004_onTap_runningActionsCount == 0) {
	obj1004_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1004_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1004_onTap_activeActionGroupIndex = -1;
		$("#obj1004").trigger("obj1004_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1004) {
				console.warn("de-queueing event obj1004." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1004").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1004_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj998
(function(){
	window.obj1004_onTap_runningActionsCount = obj1004_onTap_runningActionsCount + 1;

	var selector = "#obj998";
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
					window.obj1004_onTap_runningActionsCount = window.obj1004_onTap_runningActionsCount - 1;
if (window.obj1004_onTap_runningActionsCount < 0) {
	window.obj1004_onTap_runningActionsCount = 0;
} else if (window.obj1004_onTap_runningActionsCount == 0) {
	obj1004_onTap_actionGroup2();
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
				window.obj1004_onTap_runningActionsCount = window.obj1004_onTap_runningActionsCount - 1;
if (window.obj1004_onTap_runningActionsCount < 0) {
	window.obj1004_onTap_runningActionsCount = 0;
} else if (window.obj1004_onTap_runningActionsCount == 0) {
	obj1004_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1004_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1004_onTap_activeActionGroupIndex = -1;
		$("#obj1004").trigger("obj1004_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1004) {
				console.warn("de-queueing event obj1004." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1004").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1004_onTap_activeActionGroupIndex = 2;
	























};
obj2289_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2289_onTap_activeActionGroupIndex = -1;
		$("#obj2289").trigger("obj2289_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2289) {
				console.warn("de-queueing event obj2289." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2289").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2289_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2291();
function goToPage_2291() {
	window.obj2289_onTap_runningActionsCount = obj2289_onTap_runningActionsCount + 1;
	$("#anchor68")[0].click();
	window.obj2289_onTap_runningActionsCount = window.obj2289_onTap_runningActionsCount - 1;
if (window.obj2289_onTap_runningActionsCount < 0) {
	window.obj2289_onTap_runningActionsCount = 0;
} else if (window.obj2289_onTap_runningActionsCount == 0) {
	obj2289_onTap_actionGroup1();
}
}






















};
obj2289_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2289_onTap_activeActionGroupIndex = -1;
		$("#obj2289").trigger("obj2289_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2289) {
				console.warn("de-queueing event obj2289." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2289").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2289_onTap_activeActionGroupIndex = 1;
	























};
obj992_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj992_onTap_activeActionGroupIndex = -1;
		$("#obj992").trigger("obj992_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 992) {
				console.warn("de-queueing event obj992." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj992").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj992_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_994();
function goToPage_994() {
	window.obj992_onTap_runningActionsCount = obj992_onTap_runningActionsCount + 1;
	$("#anchor69")[0].click();
	window.obj992_onTap_runningActionsCount = window.obj992_onTap_runningActionsCount - 1;
if (window.obj992_onTap_runningActionsCount < 0) {
	window.obj992_onTap_runningActionsCount = 0;
} else if (window.obj992_onTap_runningActionsCount == 0) {
	obj992_onTap_actionGroup1();
}
}






















};
obj992_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj992_onTap_activeActionGroupIndex = -1;
		$("#obj992").trigger("obj992_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 992) {
				console.warn("de-queueing event obj992." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj992").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj992_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		































































/*
 *
 *   obj998: Event Touch Down
 *
 */
$("#obj998").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj998_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj998_onTap is still running");
	return;
}
var obj998_onTap_runningActionsCount = 0;
var obj998_onTap_loopCount = 0;
obj998_onTap_actionGroup0();
});










/*
 *
 *   obj1029: Event Touch Down
 *
 */
$("#obj1029").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1029_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1029_onTap is still running");
	return;
}
var obj1029_onTap_runningActionsCount = 0;
var obj1029_onTap_loopCount = 0;
obj1029_onTap_actionGroup0();
});










/*
 *
 *   obj1026: Event Touch Down
 *
 */
$("#obj1026").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1026_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1026_onTap is still running");
	return;
}
var obj1026_onTap_runningActionsCount = 0;
var obj1026_onTap_loopCount = 0;
obj1026_onTap_actionGroup0();
});




















/*
 *
 *   obj1017: Event Touch Down
 *
 */
$("#obj1017").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1017_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1017_onTap is still running");
	return;
}
var obj1017_onTap_runningActionsCount = 0;
var obj1017_onTap_loopCount = 0;
obj1017_onTap_actionGroup0();
});










/*
 *
 *   obj1010: Event Touch Down
 *
 */
$("#obj1010").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1010_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1010_onTap is still running");
	return;
}
var obj1010_onTap_runningActionsCount = 0;
var obj1010_onTap_loopCount = 0;
obj1010_onTap_actionGroup0();
});










/*
 *
 *   obj1004: Event Touch Down
 *
 */
$("#obj1004").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1004_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1004_onTap is still running");
	return;
}
var obj1004_onTap_runningActionsCount = 0;
var obj1004_onTap_loopCount = 0;
obj1004_onTap_actionGroup0();
});










/*
 *
 *   obj2289: Event Touch Down
 *
 */
$("#obj2289").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2289_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2289_onTap is still running");
	return;
}
var obj2289_onTap_runningActionsCount = 0;
var obj2289_onTap_loopCount = 0;
obj2289_onTap_actionGroup0();
});










/*
 *
 *   obj992: Event Touch Down
 *
 */
$("#obj992").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj992_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj992_onTap is still running");
	return;
}
var obj992_onTap_runningActionsCount = 0;
var obj992_onTap_loopCount = 0;
obj992_onTap_actionGroup0();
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
	
$("#obj1222").trigger('SCEventShow');
$("#obj2266").trigger('SCEventShow');
$("#obj988").trigger('SCEventShow');
$("#obj986").trigger('SCEventShow');
$("#obj1029").trigger('SCEventShow');
$("#obj1026").trigger('SCEventShow');
$("#obj1023").trigger('SCEventShow');
$("#obj1017").trigger('SCEventShow');
$("#obj1010").trigger('SCEventShow');
$("#obj1004").trigger('SCEventShow');
$("#obj2289").trigger('SCEventShow');
$("#obj992").trigger('SCEventShow');
	
});