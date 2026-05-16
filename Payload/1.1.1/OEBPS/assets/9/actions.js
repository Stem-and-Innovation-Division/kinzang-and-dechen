pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 1032;
pubcoder.page.title = pubcoder.page.title || "9";
pubcoder.page.number = pubcoder.page.number || 9;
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
var obj1061_onTap_activeActionGroupIndex = -1;
var obj1061_onTap_runningActionsCount = 0;
var obj1061_onTap_loopCount = 0;
var obj3237_onTap_activeActionGroupIndex = -1;
var obj3237_onTap_runningActionsCount = 0;
var obj3237_onTap_loopCount = 0;
var obj1089_onTap_activeActionGroupIndex = -1;
var obj1089_onTap_runningActionsCount = 0;
var obj1089_onTap_loopCount = 0;
var obj1080_onTap_activeActionGroupIndex = -1;
var obj1080_onTap_runningActionsCount = 0;
var obj1080_onTap_loopCount = 0;
var obj1073_onTap_activeActionGroupIndex = -1;
var obj1073_onTap_runningActionsCount = 0;
var obj1073_onTap_loopCount = 0;
var obj1067_onTap_activeActionGroupIndex = -1;
var obj1067_onTap_runningActionsCount = 0;
var obj1067_onTap_loopCount = 0;
var obj2292_onTap_activeActionGroupIndex = -1;
var obj2292_onTap_runningActionsCount = 0;
var obj2292_onTap_loopCount = 0;
var obj1055_onTap_activeActionGroupIndex = -1;
var obj1055_onTap_runningActionsCount = 0;
var obj1055_onTap_loopCount = 0;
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
		
obj1061_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1061_onTap_activeActionGroupIndex = -1;
		$("#obj1061").trigger("obj1061_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1061) {
				console.warn("de-queueing event obj1061." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1061").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1061_onTap_activeActionGroupIndex = 0;
	

















//	action: Noop
noop_1063();
function noop_1063() {
	window.obj1061_onTap_runningActionsCount = obj1061_onTap_runningActionsCount + 1;
	setTimeout(function() {
		window.obj1061_onTap_runningActionsCount = window.obj1061_onTap_runningActionsCount - 1;
if (window.obj1061_onTap_runningActionsCount < 0) {
	window.obj1061_onTap_runningActionsCount = 0;
} else if (window.obj1061_onTap_runningActionsCount == 0) {
	obj1061_onTap_actionGroup1();
}
	}, 1);
}





};
obj1061_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1061_onTap_activeActionGroupIndex = -1;
		$("#obj1061").trigger("obj1061_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1061) {
				console.warn("de-queueing event obj1061." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1061").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1061_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj1061 
hide_1065();
function hide_1065() {
	var selector = "#obj1061";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1061_onTap_runningActionsCount = obj1061_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1061_onTap_runningActionsCount = window.obj1061_onTap_runningActionsCount - 1;
if (window.obj1061_onTap_runningActionsCount < 0) {
	window.obj1061_onTap_runningActionsCount = 0;
} else if (window.obj1061_onTap_runningActionsCount == 0) {
	obj1061_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1065(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1061_onTap_runningActionsCount = window.obj1061_onTap_runningActionsCount - 1;
if (window.obj1061_onTap_runningActionsCount < 0) {
	window.obj1061_onTap_runningActionsCount = 0;
} else if (window.obj1061_onTap_runningActionsCount == 0) {
	obj1061_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1051
(function(){
	window.obj1061_onTap_runningActionsCount = obj1061_onTap_runningActionsCount + 1;

	var selector = "#obj1051";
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
					window.obj1061_onTap_runningActionsCount = window.obj1061_onTap_runningActionsCount - 1;
if (window.obj1061_onTap_runningActionsCount < 0) {
	window.obj1061_onTap_runningActionsCount = 0;
} else if (window.obj1061_onTap_runningActionsCount == 0) {
	obj1061_onTap_actionGroup2();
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
				window.obj1061_onTap_runningActionsCount = window.obj1061_onTap_runningActionsCount - 1;
if (window.obj1061_onTap_runningActionsCount < 0) {
	window.obj1061_onTap_runningActionsCount = 0;
} else if (window.obj1061_onTap_runningActionsCount == 0) {
	obj1061_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1061_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1061_onTap_activeActionGroupIndex = -1;
		$("#obj1061").trigger("obj1061_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1061) {
				console.warn("de-queueing event obj1061." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1061").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1061_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj1067
(function(){
	window.obj1061_onTap_runningActionsCount = obj1061_onTap_runningActionsCount + 1;

	var selector = "#obj1067";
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
					window.obj1061_onTap_runningActionsCount = window.obj1061_onTap_runningActionsCount - 1;
if (window.obj1061_onTap_runningActionsCount < 0) {
	window.obj1061_onTap_runningActionsCount = 0;
} else if (window.obj1061_onTap_runningActionsCount == 0) {
	obj1061_onTap_actionGroup3();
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
				window.obj1061_onTap_runningActionsCount = window.obj1061_onTap_runningActionsCount - 1;
if (window.obj1061_onTap_runningActionsCount < 0) {
	window.obj1061_onTap_runningActionsCount = 0;
} else if (window.obj1061_onTap_runningActionsCount == 0) {
	obj1061_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1061_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1061_onTap_activeActionGroupIndex = -1;
		$("#obj1061").trigger("obj1061_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1061) {
				console.warn("de-queueing event obj1061." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1061").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1061_onTap_activeActionGroupIndex = 3;
	























};
obj3237_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3237_onTap_activeActionGroupIndex = -1;
		$("#obj3237").trigger("obj3237_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3237) {
				console.warn("de-queueing event obj3237." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3237").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3237_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3239();
function goToPage_3239() {
	window.obj3237_onTap_runningActionsCount = obj3237_onTap_runningActionsCount + 1;
	$("#anchor73")[0].click();
	window.obj3237_onTap_runningActionsCount = window.obj3237_onTap_runningActionsCount - 1;
if (window.obj3237_onTap_runningActionsCount < 0) {
	window.obj3237_onTap_runningActionsCount = 0;
} else if (window.obj3237_onTap_runningActionsCount == 0) {
	obj3237_onTap_actionGroup1();
}
}






















};
obj3237_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3237_onTap_activeActionGroupIndex = -1;
		$("#obj3237").trigger("obj3237_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3237) {
				console.warn("de-queueing event obj3237." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3237").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3237_onTap_activeActionGroupIndex = 1;
	























};
obj1089_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1089_onTap_activeActionGroupIndex = -1;
		$("#obj1089").trigger("obj1089_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1089) {
				console.warn("de-queueing event obj1089." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1089").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1089_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1091();
function goToPage_1091() {
	window.obj1089_onTap_runningActionsCount = obj1089_onTap_runningActionsCount + 1;
	$("#anchor74")[0].click();
	window.obj1089_onTap_runningActionsCount = window.obj1089_onTap_runningActionsCount - 1;
if (window.obj1089_onTap_runningActionsCount < 0) {
	window.obj1089_onTap_runningActionsCount = 0;
} else if (window.obj1089_onTap_runningActionsCount == 0) {
	obj1089_onTap_actionGroup1();
}
}






















};
obj1089_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1089_onTap_activeActionGroupIndex = -1;
		$("#obj1089").trigger("obj1089_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1089) {
				console.warn("de-queueing event obj1089." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1089").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1089_onTap_activeActionGroupIndex = 1;
	























};
obj1080_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1080_onTap_activeActionGroupIndex = -1;
		$("#obj1080").trigger("obj1080_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1080) {
				console.warn("de-queueing event obj1080." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1080").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1080_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2325
(function(){
	window.obj1080_onTap_runningActionsCount = obj1080_onTap_runningActionsCount + 1;

	var selector = "#obj2325";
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
					window.obj1080_onTap_runningActionsCount = window.obj1080_onTap_runningActionsCount - 1;
if (window.obj1080_onTap_runningActionsCount < 0) {
	window.obj1080_onTap_runningActionsCount = 0;
} else if (window.obj1080_onTap_runningActionsCount == 0) {
	obj1080_onTap_actionGroup1();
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
				window.obj1080_onTap_runningActionsCount = window.obj1080_onTap_runningActionsCount - 1;
if (window.obj1080_onTap_runningActionsCount < 0) {
	window.obj1080_onTap_runningActionsCount = 0;
} else if (window.obj1080_onTap_runningActionsCount == 0) {
	obj1080_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1080_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1080_onTap_activeActionGroupIndex = -1;
		$("#obj1080").trigger("obj1080_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1080) {
				console.warn("de-queueing event obj1080." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1080").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1080_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2325 
playMovie_1083();
function playMovie_1083() {
	window.obj1080_onTap_runningActionsCount = obj1080_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2325")[0];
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
		    window.obj1080_onTap_runningActionsCount = window.obj1080_onTap_runningActionsCount - 1;
if (window.obj1080_onTap_runningActionsCount < 0) {
	window.obj1080_onTap_runningActionsCount = 0;
} else if (window.obj1080_onTap_runningActionsCount == 0) {
	obj1080_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1080_onTap_runningActionsCount = window.obj1080_onTap_runningActionsCount - 1;
if (window.obj1080_onTap_runningActionsCount < 0) {
	window.obj1080_onTap_runningActionsCount = 0;
} else if (window.obj1080_onTap_runningActionsCount == 0) {
	obj1080_onTap_actionGroup2();
}
	}
}



















};
obj1080_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1080_onTap_activeActionGroupIndex = -1;
		$("#obj1080").trigger("obj1080_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1080) {
				console.warn("de-queueing event obj1080." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1080").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1080_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1080 
hide_1084();
function hide_1084() {
	var selector = "#obj1080";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1080_onTap_runningActionsCount = obj1080_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1080_onTap_runningActionsCount = window.obj1080_onTap_runningActionsCount - 1;
if (window.obj1080_onTap_runningActionsCount < 0) {
	window.obj1080_onTap_runningActionsCount = 0;
} else if (window.obj1080_onTap_runningActionsCount == 0) {
	obj1080_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1084(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1080_onTap_runningActionsCount = window.obj1080_onTap_runningActionsCount - 1;
if (window.obj1080_onTap_runningActionsCount < 0) {
	window.obj1080_onTap_runningActionsCount = 0;
} else if (window.obj1080_onTap_runningActionsCount == 0) {
	obj1080_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1080_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1080_onTap_activeActionGroupIndex = -1;
		$("#obj1080").trigger("obj1080_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1080) {
				console.warn("de-queueing event obj1080." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1080").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1080_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1073
(function(){
	window.obj1080_onTap_runningActionsCount = obj1080_onTap_runningActionsCount + 1;

	var selector = "#obj1073";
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
					window.obj1080_onTap_runningActionsCount = window.obj1080_onTap_runningActionsCount - 1;
if (window.obj1080_onTap_runningActionsCount < 0) {
	window.obj1080_onTap_runningActionsCount = 0;
} else if (window.obj1080_onTap_runningActionsCount == 0) {
	obj1080_onTap_actionGroup4();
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
				window.obj1080_onTap_runningActionsCount = window.obj1080_onTap_runningActionsCount - 1;
if (window.obj1080_onTap_runningActionsCount < 0) {
	window.obj1080_onTap_runningActionsCount = 0;
} else if (window.obj1080_onTap_runningActionsCount == 0) {
	obj1080_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1080_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1080_onTap_activeActionGroupIndex = -1;
		$("#obj1080").trigger("obj1080_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1080) {
				console.warn("de-queueing event obj1080." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1080").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1080_onTap_activeActionGroupIndex = 4;
	























};
obj1073_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1073_onTap_activeActionGroupIndex = -1;
		$("#obj1073").trigger("obj1073_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1073) {
				console.warn("de-queueing event obj1073." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1073").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1073_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2325 
hide_1076();
function hide_1076() {
	var selector = "#obj2325";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1073_onTap_runningActionsCount = obj1073_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1073_onTap_runningActionsCount = window.obj1073_onTap_runningActionsCount - 1;
if (window.obj1073_onTap_runningActionsCount < 0) {
	window.obj1073_onTap_runningActionsCount = 0;
} else if (window.obj1073_onTap_runningActionsCount == 0) {
	obj1073_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1076(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1073_onTap_runningActionsCount = window.obj1073_onTap_runningActionsCount - 1;
if (window.obj1073_onTap_runningActionsCount < 0) {
	window.obj1073_onTap_runningActionsCount = 0;
} else if (window.obj1073_onTap_runningActionsCount == 0) {
	obj1073_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1073 
hide_1077();
function hide_1077() {
	var selector = "#obj1073";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1073_onTap_runningActionsCount = obj1073_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1073_onTap_runningActionsCount = window.obj1073_onTap_runningActionsCount - 1;
if (window.obj1073_onTap_runningActionsCount < 0) {
	window.obj1073_onTap_runningActionsCount = 0;
} else if (window.obj1073_onTap_runningActionsCount == 0) {
	obj1073_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1077(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1073_onTap_runningActionsCount = window.obj1073_onTap_runningActionsCount - 1;
if (window.obj1073_onTap_runningActionsCount < 0) {
	window.obj1073_onTap_runningActionsCount = 0;
} else if (window.obj1073_onTap_runningActionsCount == 0) {
	obj1073_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1080
(function(){
	window.obj1073_onTap_runningActionsCount = obj1073_onTap_runningActionsCount + 1;

	var selector = "#obj1080";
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
					window.obj1073_onTap_runningActionsCount = window.obj1073_onTap_runningActionsCount - 1;
if (window.obj1073_onTap_runningActionsCount < 0) {
	window.obj1073_onTap_runningActionsCount = 0;
} else if (window.obj1073_onTap_runningActionsCount == 0) {
	obj1073_onTap_actionGroup1();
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
				window.obj1073_onTap_runningActionsCount = window.obj1073_onTap_runningActionsCount - 1;
if (window.obj1073_onTap_runningActionsCount < 0) {
	window.obj1073_onTap_runningActionsCount = 0;
} else if (window.obj1073_onTap_runningActionsCount == 0) {
	obj1073_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2325 
stopMovie_1075();
function stopMovie_1075() {
	window.obj1073_onTap_runningActionsCount = obj1073_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2325")[0];
	myVideo.pause();
	window.obj1073_onTap_runningActionsCount = window.obj1073_onTap_runningActionsCount - 1;
if (window.obj1073_onTap_runningActionsCount < 0) {
	window.obj1073_onTap_runningActionsCount = 0;
} else if (window.obj1073_onTap_runningActionsCount == 0) {
	obj1073_onTap_actionGroup1();
}
}


















};
obj1073_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1073_onTap_activeActionGroupIndex = -1;
		$("#obj1073").trigger("obj1073_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1073) {
				console.warn("de-queueing event obj1073." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1073").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1073_onTap_activeActionGroupIndex = 1;
	























};
obj1067_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1067_onTap_activeActionGroupIndex = -1;
		$("#obj1067").trigger("obj1067_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1067) {
				console.warn("de-queueing event obj1067." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1067").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1067_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1051 
hide_1069();
function hide_1069() {
	var selector = "#obj1051";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1067_onTap_runningActionsCount = obj1067_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1067_onTap_runningActionsCount = window.obj1067_onTap_runningActionsCount - 1;
if (window.obj1067_onTap_runningActionsCount < 0) {
	window.obj1067_onTap_runningActionsCount = 0;
} else if (window.obj1067_onTap_runningActionsCount == 0) {
	obj1067_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1069(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1067_onTap_runningActionsCount = window.obj1067_onTap_runningActionsCount - 1;
if (window.obj1067_onTap_runningActionsCount < 0) {
	window.obj1067_onTap_runningActionsCount = 0;
} else if (window.obj1067_onTap_runningActionsCount == 0) {
	obj1067_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1067 
hide_1070();
function hide_1070() {
	var selector = "#obj1067";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1067_onTap_runningActionsCount = obj1067_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1067_onTap_runningActionsCount = window.obj1067_onTap_runningActionsCount - 1;
if (window.obj1067_onTap_runningActionsCount < 0) {
	window.obj1067_onTap_runningActionsCount = 0;
} else if (window.obj1067_onTap_runningActionsCount == 0) {
	obj1067_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1070(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1067_onTap_runningActionsCount = window.obj1067_onTap_runningActionsCount - 1;
if (window.obj1067_onTap_runningActionsCount < 0) {
	window.obj1067_onTap_runningActionsCount = 0;
} else if (window.obj1067_onTap_runningActionsCount == 0) {
	obj1067_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1051
(function(){
	window.obj1067_onTap_runningActionsCount = obj1067_onTap_runningActionsCount + 1;

	var selector = "#obj1051";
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
					window.obj1067_onTap_runningActionsCount = window.obj1067_onTap_runningActionsCount - 1;
if (window.obj1067_onTap_runningActionsCount < 0) {
	window.obj1067_onTap_runningActionsCount = 0;
} else if (window.obj1067_onTap_runningActionsCount == 0) {
	obj1067_onTap_actionGroup1();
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
				window.obj1067_onTap_runningActionsCount = window.obj1067_onTap_runningActionsCount - 1;
if (window.obj1067_onTap_runningActionsCount < 0) {
	window.obj1067_onTap_runningActionsCount = 0;
} else if (window.obj1067_onTap_runningActionsCount == 0) {
	obj1067_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1067_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1067_onTap_activeActionGroupIndex = -1;
		$("#obj1067").trigger("obj1067_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1067) {
				console.warn("de-queueing event obj1067." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1067").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1067_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj1061
(function(){
	window.obj1067_onTap_runningActionsCount = obj1067_onTap_runningActionsCount + 1;

	var selector = "#obj1061";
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
					window.obj1067_onTap_runningActionsCount = window.obj1067_onTap_runningActionsCount - 1;
if (window.obj1067_onTap_runningActionsCount < 0) {
	window.obj1067_onTap_runningActionsCount = 0;
} else if (window.obj1067_onTap_runningActionsCount == 0) {
	obj1067_onTap_actionGroup2();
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
				window.obj1067_onTap_runningActionsCount = window.obj1067_onTap_runningActionsCount - 1;
if (window.obj1067_onTap_runningActionsCount < 0) {
	window.obj1067_onTap_runningActionsCount = 0;
} else if (window.obj1067_onTap_runningActionsCount == 0) {
	obj1067_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1067_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1067_onTap_activeActionGroupIndex = -1;
		$("#obj1067").trigger("obj1067_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1067) {
				console.warn("de-queueing event obj1067." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1067").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1067_onTap_activeActionGroupIndex = 2;
	























};
obj2292_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2292_onTap_activeActionGroupIndex = -1;
		$("#obj2292").trigger("obj2292_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2292) {
				console.warn("de-queueing event obj2292." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2292").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2292_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2294();
function goToPage_2294() {
	window.obj2292_onTap_runningActionsCount = obj2292_onTap_runningActionsCount + 1;
	$("#anchor75")[0].click();
	window.obj2292_onTap_runningActionsCount = window.obj2292_onTap_runningActionsCount - 1;
if (window.obj2292_onTap_runningActionsCount < 0) {
	window.obj2292_onTap_runningActionsCount = 0;
} else if (window.obj2292_onTap_runningActionsCount == 0) {
	obj2292_onTap_actionGroup1();
}
}






















};
obj2292_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2292_onTap_activeActionGroupIndex = -1;
		$("#obj2292").trigger("obj2292_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2292) {
				console.warn("de-queueing event obj2292." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2292").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2292_onTap_activeActionGroupIndex = 1;
	























};
obj1055_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1055_onTap_activeActionGroupIndex = -1;
		$("#obj1055").trigger("obj1055_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1055) {
				console.warn("de-queueing event obj1055." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1055").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1055_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1057();
function goToPage_1057() {
	window.obj1055_onTap_runningActionsCount = obj1055_onTap_runningActionsCount + 1;
	$("#anchor76")[0].click();
	window.obj1055_onTap_runningActionsCount = window.obj1055_onTap_runningActionsCount - 1;
if (window.obj1055_onTap_runningActionsCount < 0) {
	window.obj1055_onTap_runningActionsCount = 0;
} else if (window.obj1055_onTap_runningActionsCount == 0) {
	obj1055_onTap_actionGroup1();
}
}






















};
obj1055_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1055_onTap_activeActionGroupIndex = -1;
		$("#obj1055").trigger("obj1055_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1055) {
				console.warn("de-queueing event obj1055." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1055").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1055_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		





















































/*
 *
 *   obj1061: Event Touch Down
 *
 */
$("#obj1061").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1061_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1061_onTap is still running");
	return;
}
var obj1061_onTap_runningActionsCount = 0;
var obj1061_onTap_loopCount = 0;
obj1061_onTap_actionGroup0();
});










/*
 *
 *   obj3237: Event Touch Down
 *
 */
$("#obj3237").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3237_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3237_onTap is still running");
	return;
}
var obj3237_onTap_runningActionsCount = 0;
var obj3237_onTap_loopCount = 0;
obj3237_onTap_actionGroup0();
});










/*
 *
 *   obj1089: Event Touch Down
 *
 */
$("#obj1089").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1089_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1089_onTap is still running");
	return;
}
var obj1089_onTap_runningActionsCount = 0;
var obj1089_onTap_loopCount = 0;
obj1089_onTap_actionGroup0();
});




















/*
 *
 *   obj1080: Event Touch Down
 *
 */
$("#obj1080").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1080_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1080_onTap is still running");
	return;
}
var obj1080_onTap_runningActionsCount = 0;
var obj1080_onTap_loopCount = 0;
obj1080_onTap_actionGroup0();
});










/*
 *
 *   obj1073: Event Touch Down
 *
 */
$("#obj1073").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1073_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1073_onTap is still running");
	return;
}
var obj1073_onTap_runningActionsCount = 0;
var obj1073_onTap_loopCount = 0;
obj1073_onTap_actionGroup0();
});










/*
 *
 *   obj1067: Event Touch Down
 *
 */
$("#obj1067").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1067_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1067_onTap is still running");
	return;
}
var obj1067_onTap_runningActionsCount = 0;
var obj1067_onTap_loopCount = 0;
obj1067_onTap_actionGroup0();
});










/*
 *
 *   obj2292: Event Touch Down
 *
 */
$("#obj2292").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2292_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2292_onTap is still running");
	return;
}
var obj2292_onTap_runningActionsCount = 0;
var obj2292_onTap_loopCount = 0;
obj2292_onTap_actionGroup0();
});










/*
 *
 *   obj1055: Event Touch Down
 *
 */
$("#obj1055").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1055_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1055_onTap is still running");
	return;
}
var obj1055_onTap_runningActionsCount = 0;
var obj1055_onTap_loopCount = 0;
obj1055_onTap_actionGroup0();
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
	
$("#obj1225").trigger('SCEventShow');
$("#obj2268").trigger('SCEventShow');
$("#obj1051").trigger('SCEventShow');
$("#obj1049").trigger('SCEventShow');
$("#obj3237").trigger('SCEventShow');
$("#obj1089").trigger('SCEventShow');
$("#obj1086").trigger('SCEventShow');
$("#obj1080").trigger('SCEventShow');
$("#obj1073").trigger('SCEventShow');
$("#obj1067").trigger('SCEventShow');
$("#obj2292").trigger('SCEventShow');
$("#obj1055").trigger('SCEventShow');
	
});