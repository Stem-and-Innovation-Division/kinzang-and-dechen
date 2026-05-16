pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 1095;
pubcoder.page.title = pubcoder.page.title || "10";
pubcoder.page.number = pubcoder.page.number || 10;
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
var obj1124_onTap_activeActionGroupIndex = -1;
var obj1124_onTap_runningActionsCount = 0;
var obj1124_onTap_loopCount = 0;
var obj1155_onTap_activeActionGroupIndex = -1;
var obj1155_onTap_runningActionsCount = 0;
var obj1155_onTap_loopCount = 0;
var obj1152_onTap_activeActionGroupIndex = -1;
var obj1152_onTap_runningActionsCount = 0;
var obj1152_onTap_loopCount = 0;
var obj1143_onTap_activeActionGroupIndex = -1;
var obj1143_onTap_runningActionsCount = 0;
var obj1143_onTap_loopCount = 0;
var obj1136_onTap_activeActionGroupIndex = -1;
var obj1136_onTap_runningActionsCount = 0;
var obj1136_onTap_loopCount = 0;
var obj1130_onTap_activeActionGroupIndex = -1;
var obj1130_onTap_runningActionsCount = 0;
var obj1130_onTap_loopCount = 0;
var obj2295_onTap_activeActionGroupIndex = -1;
var obj2295_onTap_runningActionsCount = 0;
var obj2295_onTap_loopCount = 0;
var obj1118_onTap_activeActionGroupIndex = -1;
var obj1118_onTap_runningActionsCount = 0;
var obj1118_onTap_loopCount = 0;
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
		
obj1124_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1124_onTap_activeActionGroupIndex = -1;
		$("#obj1124").trigger("obj1124_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1124) {
				console.warn("de-queueing event obj1124." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1124").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1124_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj4238 
hide_1126();
function hide_1126() {
	var selector = "#obj4238";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1124_onTap_runningActionsCount = obj1124_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1124_onTap_runningActionsCount = window.obj1124_onTap_runningActionsCount - 1;
if (window.obj1124_onTap_runningActionsCount < 0) {
	window.obj1124_onTap_runningActionsCount = 0;
} else if (window.obj1124_onTap_runningActionsCount == 0) {
	obj1124_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1126(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1124_onTap_runningActionsCount = window.obj1124_onTap_runningActionsCount - 1;
if (window.obj1124_onTap_runningActionsCount < 0) {
	window.obj1124_onTap_runningActionsCount = 0;
} else if (window.obj1124_onTap_runningActionsCount == 0) {
	obj1124_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1124_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1124_onTap_activeActionGroupIndex = -1;
		$("#obj1124").trigger("obj1124_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1124) {
				console.warn("de-queueing event obj1124." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1124").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1124_onTap_activeActionGroupIndex = 1;
	

//	action: hide
//	selector: obj#obj1124 
hide_1128();
function hide_1128() {
	var selector = "#obj1124";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1124_onTap_runningActionsCount = obj1124_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1124_onTap_runningActionsCount = window.obj1124_onTap_runningActionsCount - 1;
if (window.obj1124_onTap_runningActionsCount < 0) {
	window.obj1124_onTap_runningActionsCount = 0;
} else if (window.obj1124_onTap_runningActionsCount == 0) {
	obj1124_onTap_actionGroup2();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1128(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1124_onTap_runningActionsCount = window.obj1124_onTap_runningActionsCount - 1;
if (window.obj1124_onTap_runningActionsCount < 0) {
	window.obj1124_onTap_runningActionsCount = 0;
} else if (window.obj1124_onTap_runningActionsCount == 0) {
	obj1124_onTap_actionGroup2();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1114
(function(){
	window.obj1124_onTap_runningActionsCount = obj1124_onTap_runningActionsCount + 1;

	var selector = "#obj1114";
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
					window.obj1124_onTap_runningActionsCount = window.obj1124_onTap_runningActionsCount - 1;
if (window.obj1124_onTap_runningActionsCount < 0) {
	window.obj1124_onTap_runningActionsCount = 0;
} else if (window.obj1124_onTap_runningActionsCount == 0) {
	obj1124_onTap_actionGroup2();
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
				window.obj1124_onTap_runningActionsCount = window.obj1124_onTap_runningActionsCount - 1;
if (window.obj1124_onTap_runningActionsCount < 0) {
	window.obj1124_onTap_runningActionsCount = 0;
} else if (window.obj1124_onTap_runningActionsCount == 0) {
	obj1124_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1124_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1124_onTap_activeActionGroupIndex = -1;
		$("#obj1124").trigger("obj1124_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1124) {
				console.warn("de-queueing event obj1124." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1124").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1124_onTap_activeActionGroupIndex = 2;
	

//	action: show 
//	selector: #obj1130
(function(){
	window.obj1124_onTap_runningActionsCount = obj1124_onTap_runningActionsCount + 1;

	var selector = "#obj1130";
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
					window.obj1124_onTap_runningActionsCount = window.obj1124_onTap_runningActionsCount - 1;
if (window.obj1124_onTap_runningActionsCount < 0) {
	window.obj1124_onTap_runningActionsCount = 0;
} else if (window.obj1124_onTap_runningActionsCount == 0) {
	obj1124_onTap_actionGroup3();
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
				window.obj1124_onTap_runningActionsCount = window.obj1124_onTap_runningActionsCount - 1;
if (window.obj1124_onTap_runningActionsCount < 0) {
	window.obj1124_onTap_runningActionsCount = 0;
} else if (window.obj1124_onTap_runningActionsCount == 0) {
	obj1124_onTap_actionGroup3();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1124_onTap_actionGroup3 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1124_onTap_activeActionGroupIndex = -1;
		$("#obj1124").trigger("obj1124_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1124) {
				console.warn("de-queueing event obj1124." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1124").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1124_onTap_activeActionGroupIndex = 3;
	























};
obj1155_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1155_onTap_activeActionGroupIndex = -1;
		$("#obj1155").trigger("obj1155_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1155) {
				console.warn("de-queueing event obj1155." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1155").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1155_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1157();
function goToPage_1157() {
	window.obj1155_onTap_runningActionsCount = obj1155_onTap_runningActionsCount + 1;
	$("#anchor80")[0].click();
	window.obj1155_onTap_runningActionsCount = window.obj1155_onTap_runningActionsCount - 1;
if (window.obj1155_onTap_runningActionsCount < 0) {
	window.obj1155_onTap_runningActionsCount = 0;
} else if (window.obj1155_onTap_runningActionsCount == 0) {
	obj1155_onTap_actionGroup1();
}
}






















};
obj1155_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1155_onTap_activeActionGroupIndex = -1;
		$("#obj1155").trigger("obj1155_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1155) {
				console.warn("de-queueing event obj1155." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1155").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1155_onTap_activeActionGroupIndex = 1;
	























};
obj1152_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1152_onTap_activeActionGroupIndex = -1;
		$("#obj1152").trigger("obj1152_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1152) {
				console.warn("de-queueing event obj1152." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1152").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1152_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1154();
function goToPage_1154() {
	window.obj1152_onTap_runningActionsCount = obj1152_onTap_runningActionsCount + 1;
	$("#anchor81")[0].click();
	window.obj1152_onTap_runningActionsCount = window.obj1152_onTap_runningActionsCount - 1;
if (window.obj1152_onTap_runningActionsCount < 0) {
	window.obj1152_onTap_runningActionsCount = 0;
} else if (window.obj1152_onTap_runningActionsCount == 0) {
	obj1152_onTap_actionGroup1();
}
}






















};
obj1152_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1152_onTap_activeActionGroupIndex = -1;
		$("#obj1152").trigger("obj1152_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1152) {
				console.warn("de-queueing event obj1152." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1152").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1152_onTap_activeActionGroupIndex = 1;
	























};
obj1143_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1143_onTap_activeActionGroupIndex = -1;
		$("#obj1143").trigger("obj1143_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1143) {
				console.warn("de-queueing event obj1143." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1143").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1143_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2328
(function(){
	window.obj1143_onTap_runningActionsCount = obj1143_onTap_runningActionsCount + 1;

	var selector = "#obj2328";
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
					window.obj1143_onTap_runningActionsCount = window.obj1143_onTap_runningActionsCount - 1;
if (window.obj1143_onTap_runningActionsCount < 0) {
	window.obj1143_onTap_runningActionsCount = 0;
} else if (window.obj1143_onTap_runningActionsCount == 0) {
	obj1143_onTap_actionGroup1();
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
				window.obj1143_onTap_runningActionsCount = window.obj1143_onTap_runningActionsCount - 1;
if (window.obj1143_onTap_runningActionsCount < 0) {
	window.obj1143_onTap_runningActionsCount = 0;
} else if (window.obj1143_onTap_runningActionsCount == 0) {
	obj1143_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1143_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1143_onTap_activeActionGroupIndex = -1;
		$("#obj1143").trigger("obj1143_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1143) {
				console.warn("de-queueing event obj1143." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1143").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1143_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2328 
playMovie_1146();
function playMovie_1146() {
	window.obj1143_onTap_runningActionsCount = obj1143_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2328")[0];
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
		    window.obj1143_onTap_runningActionsCount = window.obj1143_onTap_runningActionsCount - 1;
if (window.obj1143_onTap_runningActionsCount < 0) {
	window.obj1143_onTap_runningActionsCount = 0;
} else if (window.obj1143_onTap_runningActionsCount == 0) {
	obj1143_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1143_onTap_runningActionsCount = window.obj1143_onTap_runningActionsCount - 1;
if (window.obj1143_onTap_runningActionsCount < 0) {
	window.obj1143_onTap_runningActionsCount = 0;
} else if (window.obj1143_onTap_runningActionsCount == 0) {
	obj1143_onTap_actionGroup2();
}
	}
}



















};
obj1143_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1143_onTap_activeActionGroupIndex = -1;
		$("#obj1143").trigger("obj1143_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1143) {
				console.warn("de-queueing event obj1143." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1143").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1143_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1143 
hide_1147();
function hide_1147() {
	var selector = "#obj1143";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1143_onTap_runningActionsCount = obj1143_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1143_onTap_runningActionsCount = window.obj1143_onTap_runningActionsCount - 1;
if (window.obj1143_onTap_runningActionsCount < 0) {
	window.obj1143_onTap_runningActionsCount = 0;
} else if (window.obj1143_onTap_runningActionsCount == 0) {
	obj1143_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1147(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1143_onTap_runningActionsCount = window.obj1143_onTap_runningActionsCount - 1;
if (window.obj1143_onTap_runningActionsCount < 0) {
	window.obj1143_onTap_runningActionsCount = 0;
} else if (window.obj1143_onTap_runningActionsCount == 0) {
	obj1143_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1143_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1143_onTap_activeActionGroupIndex = -1;
		$("#obj1143").trigger("obj1143_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1143) {
				console.warn("de-queueing event obj1143." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1143").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1143_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1136
(function(){
	window.obj1143_onTap_runningActionsCount = obj1143_onTap_runningActionsCount + 1;

	var selector = "#obj1136";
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
					window.obj1143_onTap_runningActionsCount = window.obj1143_onTap_runningActionsCount - 1;
if (window.obj1143_onTap_runningActionsCount < 0) {
	window.obj1143_onTap_runningActionsCount = 0;
} else if (window.obj1143_onTap_runningActionsCount == 0) {
	obj1143_onTap_actionGroup4();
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
				window.obj1143_onTap_runningActionsCount = window.obj1143_onTap_runningActionsCount - 1;
if (window.obj1143_onTap_runningActionsCount < 0) {
	window.obj1143_onTap_runningActionsCount = 0;
} else if (window.obj1143_onTap_runningActionsCount == 0) {
	obj1143_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1143_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1143_onTap_activeActionGroupIndex = -1;
		$("#obj1143").trigger("obj1143_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1143) {
				console.warn("de-queueing event obj1143." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1143").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1143_onTap_activeActionGroupIndex = 4;
	























};
obj1136_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1136_onTap_activeActionGroupIndex = -1;
		$("#obj1136").trigger("obj1136_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1136) {
				console.warn("de-queueing event obj1136." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1136").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1136_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2328 
hide_1139();
function hide_1139() {
	var selector = "#obj2328";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1136_onTap_runningActionsCount = obj1136_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1136_onTap_runningActionsCount = window.obj1136_onTap_runningActionsCount - 1;
if (window.obj1136_onTap_runningActionsCount < 0) {
	window.obj1136_onTap_runningActionsCount = 0;
} else if (window.obj1136_onTap_runningActionsCount == 0) {
	obj1136_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1139(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1136_onTap_runningActionsCount = window.obj1136_onTap_runningActionsCount - 1;
if (window.obj1136_onTap_runningActionsCount < 0) {
	window.obj1136_onTap_runningActionsCount = 0;
} else if (window.obj1136_onTap_runningActionsCount == 0) {
	obj1136_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1136 
hide_1140();
function hide_1140() {
	var selector = "#obj1136";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1136_onTap_runningActionsCount = obj1136_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1136_onTap_runningActionsCount = window.obj1136_onTap_runningActionsCount - 1;
if (window.obj1136_onTap_runningActionsCount < 0) {
	window.obj1136_onTap_runningActionsCount = 0;
} else if (window.obj1136_onTap_runningActionsCount == 0) {
	obj1136_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1140(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1136_onTap_runningActionsCount = window.obj1136_onTap_runningActionsCount - 1;
if (window.obj1136_onTap_runningActionsCount < 0) {
	window.obj1136_onTap_runningActionsCount = 0;
} else if (window.obj1136_onTap_runningActionsCount == 0) {
	obj1136_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1143
(function(){
	window.obj1136_onTap_runningActionsCount = obj1136_onTap_runningActionsCount + 1;

	var selector = "#obj1143";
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
					window.obj1136_onTap_runningActionsCount = window.obj1136_onTap_runningActionsCount - 1;
if (window.obj1136_onTap_runningActionsCount < 0) {
	window.obj1136_onTap_runningActionsCount = 0;
} else if (window.obj1136_onTap_runningActionsCount == 0) {
	obj1136_onTap_actionGroup1();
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
				window.obj1136_onTap_runningActionsCount = window.obj1136_onTap_runningActionsCount - 1;
if (window.obj1136_onTap_runningActionsCount < 0) {
	window.obj1136_onTap_runningActionsCount = 0;
} else if (window.obj1136_onTap_runningActionsCount == 0) {
	obj1136_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2328 
stopMovie_1138();
function stopMovie_1138() {
	window.obj1136_onTap_runningActionsCount = obj1136_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2328")[0];
	myVideo.pause();
	window.obj1136_onTap_runningActionsCount = window.obj1136_onTap_runningActionsCount - 1;
if (window.obj1136_onTap_runningActionsCount < 0) {
	window.obj1136_onTap_runningActionsCount = 0;
} else if (window.obj1136_onTap_runningActionsCount == 0) {
	obj1136_onTap_actionGroup1();
}
}


















};
obj1136_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1136_onTap_activeActionGroupIndex = -1;
		$("#obj1136").trigger("obj1136_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1136) {
				console.warn("de-queueing event obj1136." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1136").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1136_onTap_activeActionGroupIndex = 1;
	























};
obj1130_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1130_onTap_activeActionGroupIndex = -1;
		$("#obj1130").trigger("obj1130_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1130) {
				console.warn("de-queueing event obj1130." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1130").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1130_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj1114 
hide_1132();
function hide_1132() {
	var selector = "#obj1114";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1130_onTap_runningActionsCount = obj1130_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1130_onTap_runningActionsCount = window.obj1130_onTap_runningActionsCount - 1;
if (window.obj1130_onTap_runningActionsCount < 0) {
	window.obj1130_onTap_runningActionsCount = 0;
} else if (window.obj1130_onTap_runningActionsCount == 0) {
	obj1130_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1132(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1130_onTap_runningActionsCount = window.obj1130_onTap_runningActionsCount - 1;
if (window.obj1130_onTap_runningActionsCount < 0) {
	window.obj1130_onTap_runningActionsCount = 0;
} else if (window.obj1130_onTap_runningActionsCount == 0) {
	obj1130_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1130 
hide_1133();
function hide_1133() {
	var selector = "#obj1130";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1130_onTap_runningActionsCount = obj1130_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1130_onTap_runningActionsCount = window.obj1130_onTap_runningActionsCount - 1;
if (window.obj1130_onTap_runningActionsCount < 0) {
	window.obj1130_onTap_runningActionsCount = 0;
} else if (window.obj1130_onTap_runningActionsCount == 0) {
	obj1130_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1133(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1130_onTap_runningActionsCount = window.obj1130_onTap_runningActionsCount - 1;
if (window.obj1130_onTap_runningActionsCount < 0) {
	window.obj1130_onTap_runningActionsCount = 0;
} else if (window.obj1130_onTap_runningActionsCount == 0) {
	obj1130_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj4238
(function(){
	window.obj1130_onTap_runningActionsCount = obj1130_onTap_runningActionsCount + 1;

	var selector = "#obj4238";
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
					window.obj1130_onTap_runningActionsCount = window.obj1130_onTap_runningActionsCount - 1;
if (window.obj1130_onTap_runningActionsCount < 0) {
	window.obj1130_onTap_runningActionsCount = 0;
} else if (window.obj1130_onTap_runningActionsCount == 0) {
	obj1130_onTap_actionGroup1();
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
				window.obj1130_onTap_runningActionsCount = window.obj1130_onTap_runningActionsCount - 1;
if (window.obj1130_onTap_runningActionsCount < 0) {
	window.obj1130_onTap_runningActionsCount = 0;
} else if (window.obj1130_onTap_runningActionsCount == 0) {
	obj1130_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1130_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1130_onTap_activeActionGroupIndex = -1;
		$("#obj1130").trigger("obj1130_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1130) {
				console.warn("de-queueing event obj1130." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1130").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1130_onTap_activeActionGroupIndex = 1;
	

//	action: show 
//	selector: #obj1124
(function(){
	window.obj1130_onTap_runningActionsCount = obj1130_onTap_runningActionsCount + 1;

	var selector = "#obj1124";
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
					window.obj1130_onTap_runningActionsCount = window.obj1130_onTap_runningActionsCount - 1;
if (window.obj1130_onTap_runningActionsCount < 0) {
	window.obj1130_onTap_runningActionsCount = 0;
} else if (window.obj1130_onTap_runningActionsCount == 0) {
	obj1130_onTap_actionGroup2();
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
				window.obj1130_onTap_runningActionsCount = window.obj1130_onTap_runningActionsCount - 1;
if (window.obj1130_onTap_runningActionsCount < 0) {
	window.obj1130_onTap_runningActionsCount = 0;
} else if (window.obj1130_onTap_runningActionsCount == 0) {
	obj1130_onTap_actionGroup2();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1130_onTap_actionGroup2 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1130_onTap_activeActionGroupIndex = -1;
		$("#obj1130").trigger("obj1130_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1130) {
				console.warn("de-queueing event obj1130." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1130").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1130_onTap_activeActionGroupIndex = 2;
	























};
obj2295_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj2295_onTap_activeActionGroupIndex = -1;
		$("#obj2295").trigger("obj2295_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2295) {
				console.warn("de-queueing event obj2295." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2295").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2295_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_2297();
function goToPage_2297() {
	window.obj2295_onTap_runningActionsCount = obj2295_onTap_runningActionsCount + 1;
	$("#anchor82")[0].click();
	window.obj2295_onTap_runningActionsCount = window.obj2295_onTap_runningActionsCount - 1;
if (window.obj2295_onTap_runningActionsCount < 0) {
	window.obj2295_onTap_runningActionsCount = 0;
} else if (window.obj2295_onTap_runningActionsCount == 0) {
	obj2295_onTap_actionGroup1();
}
}






















};
obj2295_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj2295_onTap_activeActionGroupIndex = -1;
		$("#obj2295").trigger("obj2295_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 2295) {
				console.warn("de-queueing event obj2295." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj2295").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj2295_onTap_activeActionGroupIndex = 1;
	























};
obj1118_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1118_onTap_activeActionGroupIndex = -1;
		$("#obj1118").trigger("obj1118_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1118) {
				console.warn("de-queueing event obj1118." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1118").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1118_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1120();
function goToPage_1120() {
	window.obj1118_onTap_runningActionsCount = obj1118_onTap_runningActionsCount + 1;
	$("#anchor83")[0].click();
	window.obj1118_onTap_runningActionsCount = window.obj1118_onTap_runningActionsCount - 1;
if (window.obj1118_onTap_runningActionsCount < 0) {
	window.obj1118_onTap_runningActionsCount = 0;
} else if (window.obj1118_onTap_runningActionsCount == 0) {
	obj1118_onTap_actionGroup1();
}
}






















};
obj1118_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1118_onTap_activeActionGroupIndex = -1;
		$("#obj1118").trigger("obj1118_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1118) {
				console.warn("de-queueing event obj1118." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1118").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1118_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		































































/*
 *
 *   obj1124: Event Touch Down
 *
 */
$("#obj1124").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1124_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1124_onTap is still running");
	return;
}
var obj1124_onTap_runningActionsCount = 0;
var obj1124_onTap_loopCount = 0;
obj1124_onTap_actionGroup0();
});










/*
 *
 *   obj1155: Event Touch Down
 *
 */
$("#obj1155").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1155_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1155_onTap is still running");
	return;
}
var obj1155_onTap_runningActionsCount = 0;
var obj1155_onTap_loopCount = 0;
obj1155_onTap_actionGroup0();
});










/*
 *
 *   obj1152: Event Touch Down
 *
 */
$("#obj1152").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1152_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1152_onTap is still running");
	return;
}
var obj1152_onTap_runningActionsCount = 0;
var obj1152_onTap_loopCount = 0;
obj1152_onTap_actionGroup0();
});




















/*
 *
 *   obj1143: Event Touch Down
 *
 */
$("#obj1143").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1143_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1143_onTap is still running");
	return;
}
var obj1143_onTap_runningActionsCount = 0;
var obj1143_onTap_loopCount = 0;
obj1143_onTap_actionGroup0();
});










/*
 *
 *   obj1136: Event Touch Down
 *
 */
$("#obj1136").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1136_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1136_onTap is still running");
	return;
}
var obj1136_onTap_runningActionsCount = 0;
var obj1136_onTap_loopCount = 0;
obj1136_onTap_actionGroup0();
});










/*
 *
 *   obj1130: Event Touch Down
 *
 */
$("#obj1130").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1130_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1130_onTap is still running");
	return;
}
var obj1130_onTap_runningActionsCount = 0;
var obj1130_onTap_loopCount = 0;
obj1130_onTap_actionGroup0();
});










/*
 *
 *   obj2295: Event Touch Down
 *
 */
$("#obj2295").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj2295_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj2295_onTap is still running");
	return;
}
var obj2295_onTap_runningActionsCount = 0;
var obj2295_onTap_loopCount = 0;
obj2295_onTap_actionGroup0();
});










/*
 *
 *   obj1118: Event Touch Down
 *
 */
$("#obj1118").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1118_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1118_onTap is still running");
	return;
}
var obj1118_onTap_runningActionsCount = 0;
var obj1118_onTap_loopCount = 0;
obj1118_onTap_actionGroup0();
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
	
$("#obj1228").trigger('SCEventShow');
$("#obj2270").trigger('SCEventShow');
$("#obj1114").trigger('SCEventShow');
$("#obj1112").trigger('SCEventShow');
$("#obj1155").trigger('SCEventShow');
$("#obj1152").trigger('SCEventShow');
$("#obj1149").trigger('SCEventShow');
$("#obj1143").trigger('SCEventShow');
$("#obj1136").trigger('SCEventShow');
$("#obj1130").trigger('SCEventShow');
$("#obj2295").trigger('SCEventShow');
$("#obj1118").trigger('SCEventShow');
	
});