pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 697;
pubcoder.page.title = pubcoder.page.title || "4";
pubcoder.page.number = pubcoder.page.number || 4;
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
var obj742_onTap_activeActionGroupIndex = -1;
var obj742_onTap_runningActionsCount = 0;
var obj742_onTap_loopCount = 0;
var obj725_onTap_activeActionGroupIndex = -1;
var obj725_onTap_runningActionsCount = 0;
var obj725_onTap_loopCount = 0;
var obj739_onTap_activeActionGroupIndex = -1;
var obj739_onTap_runningActionsCount = 0;
var obj739_onTap_loopCount = 0;
var obj748_onTap_activeActionGroupIndex = -1;
var obj748_onTap_runningActionsCount = 0;
var obj748_onTap_loopCount = 0;
var obj732_onTap_activeActionGroupIndex = -1;
var obj732_onTap_runningActionsCount = 0;
var obj732_onTap_loopCount = 0;
var obj754_onTap_activeActionGroupIndex = -1;
var obj754_onTap_runningActionsCount = 0;
var obj754_onTap_loopCount = 0;
var obj716_onTap_activeActionGroupIndex = -1;
var obj716_onTap_runningActionsCount = 0;
var obj716_onTap_loopCount = 0;
var obj2277_onTap_activeActionGroupIndex = -1;
var obj2277_onTap_runningActionsCount = 0;
var obj2277_onTap_loopCount = 0;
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
		
obj742_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj742_onTap_activeActionGroupIndex = -1;
		$("#obj742").trigger("obj742_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 742) {
				console.warn("de-queueing event obj742." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj742").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj742_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj4232 
hide_744();
function hide_744() {
	var selector = "#obj4232";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj742_onTap_runningActionsCount = obj742_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj742_onTap_runningActionsCount = window.obj742_onTap_runningActionsCount - 1;
if (window.obj742_onTap_runningActionsCount < 0) {
	window.obj742_onTap_runningActionsCount = 0;
} else if (window.obj742_onTap_runningActionsCount == 0) {
	obj742_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_744(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj742_onTap_runningActionsCount = window.obj742_onTap_runningActionsCount - 1;
if (window.obj742_onTap_runningActionsCount < 0) {
	window.obj742_onTap_runningActionsCount = 0;
} else if (window.obj742_onTap_runningActionsCount == 0) {
	obj742_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj742_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj742_onTap_activeActionGroupIndex = -1;
		$("#obj742").trigger("obj742_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 742) {
				console.warn("de-queueing event obj742." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj742").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj742_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj742 
hide_746();
function hide_746() {
	var selector = "#obj742";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj742_onTap_runningActionsCount = obj742_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj742_onTap_runningActionsCount = window.obj742_onTap_runningActionsCount - 1;
if (window.obj742_onTap_runningActionsCount < 0) {
	window.obj742_onTap_runningActionsCount = 0;
} else if (window.obj742_onTap_runningActionsCount == 0) {
	obj742_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_746(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj742_onTap_runningActionsCount = window.obj742_onTap_runningActionsCount - 1;
if (window.obj742_onTap_runningActionsCount < 0) {
	window.obj742_onTap_runningActionsCount = 0;
} else if (window.obj742_onTap_runningActionsCount == 0) {
	obj742_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj730
(function(){
	window.obj742_onTap_runningActionsCount = obj742_onTap_runningActionsCount + 1;

	var selector = "#obj730";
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
					window.obj742_onTap_runningActionsCount = window.obj742_onTap_runningActionsCount - 1;
if (window.obj742_onTap_runningActionsCount < 0) {
	window.obj742_onTap_runningActionsCount = 0;
} else if (window.obj742_onTap_runningActionsCount == 0) {
	obj742_onTap_actionGroup2();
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
				window.obj742_onTap_runningActionsCount = window.obj742_onTap_runningActionsCount - 1;
if (window.obj742_onTap_runningActionsCount < 0) {
	window.obj742_onTap_runningActionsCount = 0;
} else if (window.obj742_onTap_runningActionsCount == 0) {
	obj742_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj742_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj742_onTap_activeActionGroupIndex = -1;
		$("#obj742").trigger("obj742_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 742) {
				console.warn("de-queueing event obj742." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj742").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj742_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj754
(function(){
	window.obj742_onTap_runningActionsCount = obj742_onTap_runningActionsCount + 1;

	var selector = "#obj754";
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
					window.obj742_onTap_runningActionsCount = window.obj742_onTap_runningActionsCount - 1;
if (window.obj742_onTap_runningActionsCount < 0) {
	window.obj742_onTap_runningActionsCount = 0;
} else if (window.obj742_onTap_runningActionsCount == 0) {
	obj742_onTap_actionGroup3();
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
				window.obj742_onTap_runningActionsCount = window.obj742_onTap_runningActionsCount - 1;
if (window.obj742_onTap_runningActionsCount < 0) {
	window.obj742_onTap_runningActionsCount = 0;
} else if (window.obj742_onTap_runningActionsCount == 0) {
	obj742_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj742_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj742_onTap_activeActionGroupIndex = -1;
		$("#obj742").trigger("obj742_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 742) {
				console.warn("de-queueing event obj742." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj742").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj742_onTap_activeActionGroupIndex = 3;
	























};
obj725_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj725_onTap_activeActionGroupIndex = -1;
		$("#obj725").trigger("obj725_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 725) {
				console.warn("de-queueing event obj725." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj725").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj725_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_727();
function goToPage_727() {
	window.obj725_onTap_runningActionsCount = obj725_onTap_runningActionsCount + 1;
	$("#anchor38")[0].click();
	window.obj725_onTap_runningActionsCount = window.obj725_onTap_runningActionsCount - 1;
if (window.obj725_onTap_runningActionsCount < 0) {
	window.obj725_onTap_runningActionsCount = 0;
} else if (window.obj725_onTap_runningActionsCount == 0) {
	obj725_onTap_actionGroup1();
}
}






















};
obj725_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj725_onTap_activeActionGroupIndex = -1;
		$("#obj725").trigger("obj725_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 725) {
				console.warn("de-queueing event obj725." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj725").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj725_onTap_activeActionGroupIndex = 1;
	























};
obj739_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj739_onTap_activeActionGroupIndex = -1;
		$("#obj739").trigger("obj739_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 739) {
				console.warn("de-queueing event obj739." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj739").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj739_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_741();
function goToPage_741() {
	window.obj739_onTap_runningActionsCount = obj739_onTap_runningActionsCount + 1;
	$("#anchor39")[0].click();
	window.obj739_onTap_runningActionsCount = window.obj739_onTap_runningActionsCount - 1;
if (window.obj739_onTap_runningActionsCount < 0) {
	window.obj739_onTap_runningActionsCount = 0;
} else if (window.obj739_onTap_runningActionsCount == 0) {
	obj739_onTap_actionGroup1();
}
}






















};
obj739_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj739_onTap_activeActionGroupIndex = -1;
		$("#obj739").trigger("obj739_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 739) {
				console.warn("de-queueing event obj739." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj739").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj739_onTap_activeActionGroupIndex = 1;
	























};
obj748_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj748_onTap_activeActionGroupIndex = -1;
		$("#obj748").trigger("obj748_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 748) {
				console.warn("de-queueing event obj748." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj748").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj748_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2310
(function(){
	window.obj748_onTap_runningActionsCount = obj748_onTap_runningActionsCount + 1;

	var selector = "#obj2310";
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
					window.obj748_onTap_runningActionsCount = window.obj748_onTap_runningActionsCount - 1;
if (window.obj748_onTap_runningActionsCount < 0) {
	window.obj748_onTap_runningActionsCount = 0;
} else if (window.obj748_onTap_runningActionsCount == 0) {
	obj748_onTap_actionGroup1();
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
				window.obj748_onTap_runningActionsCount = window.obj748_onTap_runningActionsCount - 1;
if (window.obj748_onTap_runningActionsCount < 0) {
	window.obj748_onTap_runningActionsCount = 0;
} else if (window.obj748_onTap_runningActionsCount == 0) {
	obj748_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj748_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj748_onTap_activeActionGroupIndex = -1;
		$("#obj748").trigger("obj748_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 748) {
				console.warn("de-queueing event obj748." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj748").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj748_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2310 
playMovie_751();
function playMovie_751() {
	window.obj748_onTap_runningActionsCount = obj748_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2310")[0];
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
		    window.obj748_onTap_runningActionsCount = window.obj748_onTap_runningActionsCount - 1;
if (window.obj748_onTap_runningActionsCount < 0) {
	window.obj748_onTap_runningActionsCount = 0;
} else if (window.obj748_onTap_runningActionsCount == 0) {
	obj748_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj748_onTap_runningActionsCount = window.obj748_onTap_runningActionsCount - 1;
if (window.obj748_onTap_runningActionsCount < 0) {
	window.obj748_onTap_runningActionsCount = 0;
} else if (window.obj748_onTap_runningActionsCount == 0) {
	obj748_onTap_actionGroup2();
}
	}
}



















};
obj748_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj748_onTap_activeActionGroupIndex = -1;
		$("#obj748").trigger("obj748_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 748) {
				console.warn("de-queueing event obj748." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj748").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj748_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj748 
hide_752();
function hide_752() {
	var selector = "#obj748";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj748_onTap_runningActionsCount = obj748_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj748_onTap_runningActionsCount = window.obj748_onTap_runningActionsCount - 1;
if (window.obj748_onTap_runningActionsCount < 0) {
	window.obj748_onTap_runningActionsCount = 0;
} else if (window.obj748_onTap_runningActionsCount == 0) {
	obj748_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_752(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj748_onTap_runningActionsCount = window.obj748_onTap_runningActionsCount - 1;
if (window.obj748_onTap_runningActionsCount < 0) {
	window.obj748_onTap_runningActionsCount = 0;
} else if (window.obj748_onTap_runningActionsCount == 0) {
	obj748_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj748_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj748_onTap_activeActionGroupIndex = -1;
		$("#obj748").trigger("obj748_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 748) {
				console.warn("de-queueing event obj748." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj748").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj748_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj732
(function(){
	window.obj748_onTap_runningActionsCount = obj748_onTap_runningActionsCount + 1;

	var selector = "#obj732";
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
					window.obj748_onTap_runningActionsCount = window.obj748_onTap_runningActionsCount - 1;
if (window.obj748_onTap_runningActionsCount < 0) {
	window.obj748_onTap_runningActionsCount = 0;
} else if (window.obj748_onTap_runningActionsCount == 0) {
	obj748_onTap_actionGroup4();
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
				window.obj748_onTap_runningActionsCount = window.obj748_onTap_runningActionsCount - 1;
if (window.obj748_onTap_runningActionsCount < 0) {
	window.obj748_onTap_runningActionsCount = 0;
} else if (window.obj748_onTap_runningActionsCount == 0) {
	obj748_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj748_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj748_onTap_activeActionGroupIndex = -1;
		$("#obj748").trigger("obj748_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 748) {
				console.warn("de-queueing event obj748." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj748").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj748_onTap_activeActionGroupIndex = 4;
	























};
obj732_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj732_onTap_activeActionGroupIndex = -1;
		$("#obj732").trigger("obj732_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 732) {
				console.warn("de-queueing event obj732." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj732").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj732_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2310 
hide_735();
function hide_735() {
	var selector = "#obj2310";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj732_onTap_runningActionsCount = obj732_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj732_onTap_runningActionsCount = window.obj732_onTap_runningActionsCount - 1;
if (window.obj732_onTap_runningActionsCount < 0) {
	window.obj732_onTap_runningActionsCount = 0;
} else if (window.obj732_onTap_runningActionsCount == 0) {
	obj732_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_735(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj732_onTap_runningActionsCount = window.obj732_onTap_runningActionsCount - 1;
if (window.obj732_onTap_runningActionsCount < 0) {
	window.obj732_onTap_runningActionsCount = 0;
} else if (window.obj732_onTap_runningActionsCount == 0) {
	obj732_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj732 
hide_736();
function hide_736() {
	var selector = "#obj732";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj732_onTap_runningActionsCount = obj732_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj732_onTap_runningActionsCount = window.obj732_onTap_runningActionsCount - 1;
if (window.obj732_onTap_runningActionsCount < 0) {
	window.obj732_onTap_runningActionsCount = 0;
} else if (window.obj732_onTap_runningActionsCount == 0) {
	obj732_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_736(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj732_onTap_runningActionsCount = window.obj732_onTap_runningActionsCount - 1;
if (window.obj732_onTap_runningActionsCount < 0) {
	window.obj732_onTap_runningActionsCount = 0;
} else if (window.obj732_onTap_runningActionsCount == 0) {
	obj732_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj748
(function(){
	window.obj732_onTap_runningActionsCount = obj732_onTap_runningActionsCount + 1;

	var selector = "#obj748";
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
					window.obj732_onTap_runningActionsCount = window.obj732_onTap_runningActionsCount - 1;
if (window.obj732_onTap_runningActionsCount < 0) {
	window.obj732_onTap_runningActionsCount = 0;
} else if (window.obj732_onTap_runningActionsCount == 0) {
	obj732_onTap_actionGroup1();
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
				window.obj732_onTap_runningActionsCount = window.obj732_onTap_runningActionsCount - 1;
if (window.obj732_onTap_runningActionsCount < 0) {
	window.obj732_onTap_runningActionsCount = 0;
} else if (window.obj732_onTap_runningActionsCount == 0) {
	obj732_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2310 
stopMovie_734();
function stopMovie_734() {
	window.obj732_onTap_runningActionsCount = obj732_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2310")[0];
	myVideo.pause();
	window.obj732_onTap_runningActionsCount = window.obj732_onTap_runningActionsCount - 1;
if (window.obj732_onTap_runningActionsCount < 0) {
	window.obj732_onTap_runningActionsCount = 0;
} else if (window.obj732_onTap_runningActionsCount == 0) {
	obj732_onTap_actionGroup1();
}
}


















};
obj732_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj732_onTap_activeActionGroupIndex = -1;
		$("#obj732").trigger("obj732_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 732) {
				console.warn("de-queueing event obj732." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj732").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj732_onTap_activeActionGroupIndex = 1;
	























};
obj754_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj754_onTap_activeActionGroupIndex = -1;
		$("#obj754").trigger("obj754_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 754) {
				console.warn("de-queueing event obj754." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj754").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj754_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj730 
hide_756();
function hide_756() {
	var selector = "#obj730";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj754_onTap_runningActionsCount = obj754_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj754_onTap_runningActionsCount = window.obj754_onTap_runningActionsCount - 1;
if (window.obj754_onTap_runningActionsCount < 0) {
	window.obj754_onTap_runningActionsCount = 0;
} else if (window.obj754_onTap_runningActionsCount == 0) {
	obj754_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_756(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj754_onTap_runningActionsCount = window.obj754_onTap_runningActionsCount - 1;
if (window.obj754_onTap_runningActionsCount < 0) {
	window.obj754_onTap_runningActionsCount = 0;
} else if (window.obj754_onTap_runningActionsCount == 0) {
	obj754_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj754 
hide_757();
function hide_757() {
	var selector = "#obj754";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj754_onTap_runningActionsCount = obj754_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj754_onTap_runningActionsCount = window.obj754_onTap_runningActionsCount - 1;
if (window.obj754_onTap_runningActionsCount < 0) {
	window.obj754_onTap_runningActionsCount = 0;
} else if (window.obj754_onTap_runningActionsCount == 0) {
	obj754_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_757(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj754_onTap_runningActionsCount = window.obj754_onTap_runningActionsCount - 1;
if (window.obj754_onTap_runningActionsCount < 0) {
	window.obj754_onTap_runningActionsCount = 0;
} else if (window.obj754_onTap_runningActionsCount == 0) {
	obj754_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj4232
(function(){
	window.obj754_onTap_runningActionsCount = obj754_onTap_runningActionsCount + 1;

	var selector = "#obj4232";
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
					window.obj754_onTap_runningActionsCount = window.obj754_onTap_runningActionsCount - 1;
if (window.obj754_onTap_runningActionsCount < 0) {
	window.obj754_onTap_runningActionsCount = 0;
} else if (window.obj754_onTap_runningActionsCount == 0) {
	obj754_onTap_actionGroup1();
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
				window.obj754_onTap_runningActionsCount = window.obj754_onTap_runningActionsCount - 1;
if (window.obj754_onTap_runningActionsCount < 0) {
	window.obj754_onTap_runningActionsCount = 0;
} else if (window.obj754_onTap_runningActionsCount == 0) {
	obj754_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj754_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj754_onTap_activeActionGroupIndex = -1;
		$("#obj754").trigger("obj754_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 754) {
				console.warn("de-queueing event obj754." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj754").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj754_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj742
(function(){
	window.obj754_onTap_runningActionsCount = obj754_onTap_runningActionsCount + 1;

	var selector = "#obj742";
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
					window.obj754_onTap_runningActionsCount = window.obj754_onTap_runningActionsCount - 1;
if (window.obj754_onTap_runningActionsCount < 0) {
	window.obj754_onTap_runningActionsCount = 0;
} else if (window.obj754_onTap_runningActionsCount == 0) {
	obj754_onTap_actionGroup2();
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
				window.obj754_onTap_runningActionsCount = window.obj754_onTap_runningActionsCount - 1;
if (window.obj754_onTap_runningActionsCount < 0) {
	window.obj754_onTap_runningActionsCount = 0;
} else if (window.obj754_onTap_runningActionsCount == 0) {
	obj754_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj754_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj754_onTap_activeActionGroupIndex = -1;
		$("#obj754").trigger("obj754_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 754) {
				console.warn("de-queueing event obj754." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj754").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj754_onTap_activeActionGroupIndex = 2;
	























};
obj716_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj716_onTap_activeActionGroupIndex = -1;
		$("#obj716").trigger("obj716_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 716) {
				console.warn("de-queueing event obj716." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj716").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj716_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_718();
function goToPage_718() {
	window.obj716_onTap_runningActionsCount = obj716_onTap_runningActionsCount + 1;
	$("#anchor40")[0].click();
	window.obj716_onTap_runningActionsCount = window.obj716_onTap_runningActionsCount - 1;
if (window.obj716_onTap_runningActionsCount < 0) {
	window.obj716_onTap_runningActionsCount = 0;
} else if (window.obj716_onTap_runningActionsCount == 0) {
	obj716_onTap_actionGroup1();
}
}






















};
obj716_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj716_onTap_activeActionGroupIndex = -1;
		$("#obj716").trigger("obj716_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 716) {
				console.warn("de-queueing event obj716." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj716").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj716_onTap_activeActionGroupIndex = 1;
	























};
obj2277_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2277_onTap_activeActionGroupIndex = -1;
		$("#obj2277").trigger("obj2277_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2277) {
				console.warn("de-queueing event obj2277." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2277").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2277_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2279();
function goToPage_2279() {
	window.obj2277_onTap_runningActionsCount = obj2277_onTap_runningActionsCount + 1;
	$("#anchor41")[0].click();
	window.obj2277_onTap_runningActionsCount = window.obj2277_onTap_runningActionsCount - 1;
if (window.obj2277_onTap_runningActionsCount < 0) {
	window.obj2277_onTap_runningActionsCount = 0;
} else if (window.obj2277_onTap_runningActionsCount == 0) {
	obj2277_onTap_actionGroup1();
}
}






















};
obj2277_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2277_onTap_activeActionGroupIndex = -1;
		$("#obj2277").trigger("obj2277_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2277) {
				console.warn("de-queueing event obj2277." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2277").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2277_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		































































/*
 *
 *   obj742: Event Touch Down
 *
 */
$("#obj742").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj742_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj742_onTap is still running");
	return;
}
var obj742_onTap_runningActionsCount = 0;
var obj742_onTap_loopCount = 0;
obj742_onTap_actionGroup0();
});










/*
 *
 *   obj725: Event Touch Down
 *
 */
$("#obj725").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj725_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj725_onTap is still running");
	return;
}
var obj725_onTap_runningActionsCount = 0;
var obj725_onTap_loopCount = 0;
obj725_onTap_actionGroup0();
});










/*
 *
 *   obj739: Event Touch Down
 *
 */
$("#obj739").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj739_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj739_onTap is still running");
	return;
}
var obj739_onTap_runningActionsCount = 0;
var obj739_onTap_loopCount = 0;
obj739_onTap_actionGroup0();
});




















/*
 *
 *   obj748: Event Touch Down
 *
 */
$("#obj748").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj748_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj748_onTap is still running");
	return;
}
var obj748_onTap_runningActionsCount = 0;
var obj748_onTap_loopCount = 0;
obj748_onTap_actionGroup0();
});










/*
 *
 *   obj732: Event Touch Down
 *
 */
$("#obj732").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj732_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj732_onTap is still running");
	return;
}
var obj732_onTap_runningActionsCount = 0;
var obj732_onTap_loopCount = 0;
obj732_onTap_actionGroup0();
});










/*
 *
 *   obj754: Event Touch Down
 *
 */
$("#obj754").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj754_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj754_onTap is still running");
	return;
}
var obj754_onTap_runningActionsCount = 0;
var obj754_onTap_loopCount = 0;
obj754_onTap_actionGroup0();
});










/*
 *
 *   obj716: Event Touch Down
 *
 */
$("#obj716").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj716_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj716_onTap is still running");
	return;
}
var obj716_onTap_runningActionsCount = 0;
var obj716_onTap_loopCount = 0;
obj716_onTap_actionGroup0();
});










/*
 *
 *   obj2277: Event Touch Down
 *
 */
$("#obj2277").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2277_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2277_onTap is still running");
	return;
}
var obj2277_onTap_runningActionsCount = 0;
var obj2277_onTap_loopCount = 0;
obj2277_onTap_actionGroup0();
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
	
$("#obj957").trigger('SCEventShow');
$("#obj2258").trigger('SCEventShow');
$("#obj730").trigger('SCEventShow');
$("#obj714").trigger('SCEventShow');
$("#obj725").trigger('SCEventShow');
$("#obj739").trigger('SCEventShow');
$("#obj722").trigger('SCEventShow');
$("#obj748").trigger('SCEventShow');
$("#obj754").trigger('SCEventShow');
$("#obj716").trigger('SCEventShow');
$("#obj2277").trigger('SCEventShow');
	
});