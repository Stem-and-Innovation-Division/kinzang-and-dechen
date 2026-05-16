pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 1318;
pubcoder.page.title = pubcoder.page.title || "13";
pubcoder.page.number = pubcoder.page.number || 13;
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
var obj1804_onTouchUp_activeActionGroupIndex = -1;
var obj1804_onTouchUp_runningActionsCount = 0;
var obj1804_onTouchUp_loopCount = 0;
var obj3246_onTap_activeActionGroupIndex = -1;
var obj3246_onTap_runningActionsCount = 0;
var obj3246_onTap_loopCount = 0;
var obj1356_onTap_activeActionGroupIndex = -1;
var obj1356_onTap_runningActionsCount = 0;
var obj1356_onTap_loopCount = 0;
var obj1359_onTap_activeActionGroupIndex = -1;
var obj1359_onTap_runningActionsCount = 0;
var obj1359_onTap_loopCount = 0;
var obj1340_onTap_activeActionGroupIndex = -1;
var obj1340_onTap_runningActionsCount = 0;
var obj1340_onTap_loopCount = 0;
var obj1337_onTap_activeActionGroupIndex = -1;
var obj1337_onTap_runningActionsCount = 0;
var obj1337_onTap_loopCount = 0;
var obj1347_onTap_activeActionGroupIndex = -1;
var obj1347_onTap_runningActionsCount = 0;
var obj1347_onTap_loopCount = 0;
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
	
(function () {
	const objId = "obj1374";
	const config = {
		appdata: {
			pairs: [
    {
        "index": 0,
        "word": "ཁྱིམ།",
        "picture": "../images/House.jpg"
    },
    {
        "index": 1,
        "word": "ཞིང་།",
        "picture": "../images/Fields.jpg"
    },
    {
        "index": 2,
        "word": "ལྡུམ་ར།",
        "picture": "../images/Garden.jpg"
    },
    {
        "index": 3,
        "word": "གཟར་ཁ།",
        "picture": "../images/WaterTap.jpg"
    }
]
,
			checksum: "D83FF52A6D0554D82E2DC92ECDC73C09",
			assessmentID: "matchWordWithPicture1374",
			assessmentCategory: ""
		},
		options: {
			title: "",
			randomPairsToDisplay: 0,
			wordsPosition: "bottom",
			revealCorrectMatches: true,
			autosave: true
		}
	};
	var controller = new SCMatchWordWithPicture(objId, config);
	pubcoder.controllers.SCMatchWordWithPicture = pubcoder.controllers.SCMatchWordWithPicture || {};
	pubcoder.controllers.SCMatchWordWithPicture[objId] = controller;
	pubcoder.controllers.all[objId] = controller;
})();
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
		
obj1804_onTouchUp_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1804_onTouchUp_activeActionGroupIndex = -1;
		$("#obj1804").trigger("obj1804_onTouchUp_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1804) {
				console.warn("de-queueing event obj1804." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1804").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1804_onTouchUp_activeActionGroupIndex = 0;
	















//	action: Run JavaScript
runjs_1826();
function runjs_1826() {
	window.obj1804_onTouchUp_runningActionsCount = obj1804_onTouchUp_runningActionsCount + 1;

	pubcoder.controllers.SCMatchWordWithPicture["obj1374"].reset(); 
	
	setTimeout(function() {
		window.obj1804_onTouchUp_runningActionsCount = window.obj1804_onTouchUp_runningActionsCount - 1;
if (window.obj1804_onTouchUp_runningActionsCount < 0) {
	window.obj1804_onTouchUp_runningActionsCount = 0;
} else if (window.obj1804_onTouchUp_runningActionsCount == 0) {
	obj1804_onTouchUp_actionGroup1();
}
	}, 1);
}








};
obj1804_onTouchUp_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1804_onTouchUp_activeActionGroupIndex = -1;
		$("#obj1804").trigger("obj1804_onTouchUp_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1804) {
				console.warn("de-queueing event obj1804." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1804").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1804_onTouchUp_activeActionGroupIndex = 1;
	























};
obj3246_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj3246_onTap_activeActionGroupIndex = -1;
		$("#obj3246").trigger("obj3246_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3246) {
				console.warn("de-queueing event obj3246." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3246").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3246_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_3248();
function goToPage_3248() {
	window.obj3246_onTap_runningActionsCount = obj3246_onTap_runningActionsCount + 1;
	$("#anchor102")[0].click();
	window.obj3246_onTap_runningActionsCount = window.obj3246_onTap_runningActionsCount - 1;
if (window.obj3246_onTap_runningActionsCount < 0) {
	window.obj3246_onTap_runningActionsCount = 0;
} else if (window.obj3246_onTap_runningActionsCount == 0) {
	obj3246_onTap_actionGroup1();
}
}






















};
obj3246_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj3246_onTap_activeActionGroupIndex = -1;
		$("#obj3246").trigger("obj3246_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 3246) {
				console.warn("de-queueing event obj3246." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj3246").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj3246_onTap_activeActionGroupIndex = 1;
	























};
obj1356_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1356_onTap_activeActionGroupIndex = -1;
		$("#obj1356").trigger("obj1356_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1356) {
				console.warn("de-queueing event obj1356." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1356").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1356_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1358();
function goToPage_1358() {
	window.obj1356_onTap_runningActionsCount = obj1356_onTap_runningActionsCount + 1;
	$("#anchor103")[0].click();
	window.obj1356_onTap_runningActionsCount = window.obj1356_onTap_runningActionsCount - 1;
if (window.obj1356_onTap_runningActionsCount < 0) {
	window.obj1356_onTap_runningActionsCount = 0;
} else if (window.obj1356_onTap_runningActionsCount == 0) {
	obj1356_onTap_actionGroup1();
}
}






















};
obj1356_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1356_onTap_activeActionGroupIndex = -1;
		$("#obj1356").trigger("obj1356_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1356) {
				console.warn("de-queueing event obj1356." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1356").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1356_onTap_activeActionGroupIndex = 1;
	























};
obj1359_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1359_onTap_activeActionGroupIndex = -1;
		$("#obj1359").trigger("obj1359_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1359) {
				console.warn("de-queueing event obj1359." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1359").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1359_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1361();
function goToPage_1361() {
	window.obj1359_onTap_runningActionsCount = obj1359_onTap_runningActionsCount + 1;
	$("#anchor104")[0].click();
	window.obj1359_onTap_runningActionsCount = window.obj1359_onTap_runningActionsCount - 1;
if (window.obj1359_onTap_runningActionsCount < 0) {
	window.obj1359_onTap_runningActionsCount = 0;
} else if (window.obj1359_onTap_runningActionsCount == 0) {
	obj1359_onTap_actionGroup1();
}
}






















};
obj1359_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1359_onTap_activeActionGroupIndex = -1;
		$("#obj1359").trigger("obj1359_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1359) {
				console.warn("de-queueing event obj1359." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1359").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1359_onTap_activeActionGroupIndex = 1;
	























};
obj1340_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1340_onTap_activeActionGroupIndex = -1;
		$("#obj1340").trigger("obj1340_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1340) {
				console.warn("de-queueing event obj1340." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1340").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1340_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2337 
hide_1343();
function hide_1343() {
	var selector = "#obj2337";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1340_onTap_runningActionsCount = obj1340_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1340_onTap_runningActionsCount = window.obj1340_onTap_runningActionsCount - 1;
if (window.obj1340_onTap_runningActionsCount < 0) {
	window.obj1340_onTap_runningActionsCount = 0;
} else if (window.obj1340_onTap_runningActionsCount == 0) {
	obj1340_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1343(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1340_onTap_runningActionsCount = window.obj1340_onTap_runningActionsCount - 1;
if (window.obj1340_onTap_runningActionsCount < 0) {
	window.obj1340_onTap_runningActionsCount = 0;
} else if (window.obj1340_onTap_runningActionsCount == 0) {
	obj1340_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1340 
hide_1344();
function hide_1344() {
	var selector = "#obj1340";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1340_onTap_runningActionsCount = obj1340_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1340_onTap_runningActionsCount = window.obj1340_onTap_runningActionsCount - 1;
if (window.obj1340_onTap_runningActionsCount < 0) {
	window.obj1340_onTap_runningActionsCount = 0;
} else if (window.obj1340_onTap_runningActionsCount == 0) {
	obj1340_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1344(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1340_onTap_runningActionsCount = window.obj1340_onTap_runningActionsCount - 1;
if (window.obj1340_onTap_runningActionsCount < 0) {
	window.obj1340_onTap_runningActionsCount = 0;
} else if (window.obj1340_onTap_runningActionsCount == 0) {
	obj1340_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1347
(function(){
	window.obj1340_onTap_runningActionsCount = obj1340_onTap_runningActionsCount + 1;

	var selector = "#obj1347";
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
					window.obj1340_onTap_runningActionsCount = window.obj1340_onTap_runningActionsCount - 1;
if (window.obj1340_onTap_runningActionsCount < 0) {
	window.obj1340_onTap_runningActionsCount = 0;
} else if (window.obj1340_onTap_runningActionsCount == 0) {
	obj1340_onTap_actionGroup1();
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
				window.obj1340_onTap_runningActionsCount = window.obj1340_onTap_runningActionsCount - 1;
if (window.obj1340_onTap_runningActionsCount < 0) {
	window.obj1340_onTap_runningActionsCount = 0;
} else if (window.obj1340_onTap_runningActionsCount == 0) {
	obj1340_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2337 
stopMovie_1342();
function stopMovie_1342() {
	window.obj1340_onTap_runningActionsCount = obj1340_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2337")[0];
	myVideo.pause();
	window.obj1340_onTap_runningActionsCount = window.obj1340_onTap_runningActionsCount - 1;
if (window.obj1340_onTap_runningActionsCount < 0) {
	window.obj1340_onTap_runningActionsCount = 0;
} else if (window.obj1340_onTap_runningActionsCount == 0) {
	obj1340_onTap_actionGroup1();
}
}


















};
obj1340_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1340_onTap_activeActionGroupIndex = -1;
		$("#obj1340").trigger("obj1340_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1340) {
				console.warn("de-queueing event obj1340." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1340").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1340_onTap_activeActionGroupIndex = 1;
	























};
obj1337_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1337_onTap_activeActionGroupIndex = -1;
		$("#obj1337").trigger("obj1337_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1337) {
				console.warn("de-queueing event obj1337." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1337").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1337_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1339();
function goToPage_1339() {
	window.obj1337_onTap_runningActionsCount = obj1337_onTap_runningActionsCount + 1;
	$("#anchor105")[0].click();
	window.obj1337_onTap_runningActionsCount = window.obj1337_onTap_runningActionsCount - 1;
if (window.obj1337_onTap_runningActionsCount < 0) {
	window.obj1337_onTap_runningActionsCount = 0;
} else if (window.obj1337_onTap_runningActionsCount == 0) {
	obj1337_onTap_actionGroup1();
}
}






















};
obj1337_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1337_onTap_activeActionGroupIndex = -1;
		$("#obj1337").trigger("obj1337_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1337) {
				console.warn("de-queueing event obj1337." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1337").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1337_onTap_activeActionGroupIndex = 1;
	























};
obj1347_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1347_onTap_activeActionGroupIndex = -1;
		$("#obj1347").trigger("obj1347_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1347) {
				console.warn("de-queueing event obj1347." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1347").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1347_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2337
(function(){
	window.obj1347_onTap_runningActionsCount = obj1347_onTap_runningActionsCount + 1;

	var selector = "#obj2337";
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
					window.obj1347_onTap_runningActionsCount = window.obj1347_onTap_runningActionsCount - 1;
if (window.obj1347_onTap_runningActionsCount < 0) {
	window.obj1347_onTap_runningActionsCount = 0;
} else if (window.obj1347_onTap_runningActionsCount == 0) {
	obj1347_onTap_actionGroup1();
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
				window.obj1347_onTap_runningActionsCount = window.obj1347_onTap_runningActionsCount - 1;
if (window.obj1347_onTap_runningActionsCount < 0) {
	window.obj1347_onTap_runningActionsCount = 0;
} else if (window.obj1347_onTap_runningActionsCount == 0) {
	obj1347_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1347_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1347_onTap_activeActionGroupIndex = -1;
		$("#obj1347").trigger("obj1347_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1347) {
				console.warn("de-queueing event obj1347." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1347").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1347_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2337 
playMovie_1350();
function playMovie_1350() {
	window.obj1347_onTap_runningActionsCount = obj1347_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2337")[0];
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
		    window.obj1347_onTap_runningActionsCount = window.obj1347_onTap_runningActionsCount - 1;
if (window.obj1347_onTap_runningActionsCount < 0) {
	window.obj1347_onTap_runningActionsCount = 0;
} else if (window.obj1347_onTap_runningActionsCount == 0) {
	obj1347_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1347_onTap_runningActionsCount = window.obj1347_onTap_runningActionsCount - 1;
if (window.obj1347_onTap_runningActionsCount < 0) {
	window.obj1347_onTap_runningActionsCount = 0;
} else if (window.obj1347_onTap_runningActionsCount == 0) {
	obj1347_onTap_actionGroup2();
}
	}
}



















};
obj1347_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1347_onTap_activeActionGroupIndex = -1;
		$("#obj1347").trigger("obj1347_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1347) {
				console.warn("de-queueing event obj1347." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1347").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1347_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1347 
hide_1351();
function hide_1351() {
	var selector = "#obj1347";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1347_onTap_runningActionsCount = obj1347_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1347_onTap_runningActionsCount = window.obj1347_onTap_runningActionsCount - 1;
if (window.obj1347_onTap_runningActionsCount < 0) {
	window.obj1347_onTap_runningActionsCount = 0;
} else if (window.obj1347_onTap_runningActionsCount == 0) {
	obj1347_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1351(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1347_onTap_runningActionsCount = window.obj1347_onTap_runningActionsCount - 1;
if (window.obj1347_onTap_runningActionsCount < 0) {
	window.obj1347_onTap_runningActionsCount = 0;
} else if (window.obj1347_onTap_runningActionsCount == 0) {
	obj1347_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1347_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1347_onTap_activeActionGroupIndex = -1;
		$("#obj1347").trigger("obj1347_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1347) {
				console.warn("de-queueing event obj1347." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1347").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1347_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1340
(function(){
	window.obj1347_onTap_runningActionsCount = obj1347_onTap_runningActionsCount + 1;

	var selector = "#obj1340";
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
					window.obj1347_onTap_runningActionsCount = window.obj1347_onTap_runningActionsCount - 1;
if (window.obj1347_onTap_runningActionsCount < 0) {
	window.obj1347_onTap_runningActionsCount = 0;
} else if (window.obj1347_onTap_runningActionsCount == 0) {
	obj1347_onTap_actionGroup4();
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
				window.obj1347_onTap_runningActionsCount = window.obj1347_onTap_runningActionsCount - 1;
if (window.obj1347_onTap_runningActionsCount < 0) {
	window.obj1347_onTap_runningActionsCount = 0;
} else if (window.obj1347_onTap_runningActionsCount == 0) {
	obj1347_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1347_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1347_onTap_activeActionGroupIndex = -1;
		$("#obj1347").trigger("obj1347_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1347) {
				console.warn("de-queueing event obj1347." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1347").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1347_onTap_activeActionGroupIndex = 4;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		

































/*
 *
 *   obj1804: Event Touch Up
 *
 */
$("#obj1804").bind("touchdown touchmove", function(event) {
	event.preventDefault(); // prevent readers from starting a page swipe on this element
})
$("#obj1804").bind(window.touchUpEvent, function(event) {
	event.preventDefault();
	var startActionList = function() {
		$("#obj1804").unbind("obj1804_onTouchDown_ended", startActionList);
	    if (window.obj1804_onTouchUp_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1804_onTouchUp is still running");
	return;
}
var obj1804_onTouchUp_runningActionsCount = 0;
var obj1804_onTouchUp_loopCount = 0;
obj1804_onTouchUp_actionGroup0();
	};
	if ((window['obj1804_onTouchDown_activeActionGroupIndex'] == undefined) || window.obj1804_onTouchDown_activeActionGroupIndex == -1) {
		startActionList();
	} else {
		$("#obj1804").bind("obj1804_onTouchDown_ended", startActionList);
	}
});



















/*
 *
 *   obj3246: Event Touch Down
 *
 */
$("#obj3246").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj3246_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj3246_onTap is still running");
	return;
}
var obj3246_onTap_runningActionsCount = 0;
var obj3246_onTap_loopCount = 0;
obj3246_onTap_actionGroup0();
});










/*
 *
 *   obj1356: Event Touch Down
 *
 */
$("#obj1356").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1356_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1356_onTap is still running");
	return;
}
var obj1356_onTap_runningActionsCount = 0;
var obj1356_onTap_loopCount = 0;
obj1356_onTap_actionGroup0();
});










/*
 *
 *   obj1359: Event Touch Down
 *
 */
$("#obj1359").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1359_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1359_onTap is still running");
	return;
}
var obj1359_onTap_runningActionsCount = 0;
var obj1359_onTap_loopCount = 0;
obj1359_onTap_actionGroup0();
});










/*
 *
 *   obj1340: Event Touch Down
 *
 */
$("#obj1340").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1340_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1340_onTap is still running");
	return;
}
var obj1340_onTap_runningActionsCount = 0;
var obj1340_onTap_loopCount = 0;
obj1340_onTap_actionGroup0();
});




















/*
 *
 *   obj1337: Event Touch Down
 *
 */
$("#obj1337").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1337_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1337_onTap is still running");
	return;
}
var obj1337_onTap_runningActionsCount = 0;
var obj1337_onTap_loopCount = 0;
obj1337_onTap_actionGroup0();
});










/*
 *
 *   obj1347: Event Touch Down
 *
 */
$("#obj1347").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1347_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1347_onTap is still running");
	return;
}
var obj1347_onTap_runningActionsCount = 0;
var obj1347_onTap_loopCount = 0;
obj1347_onTap_actionGroup0();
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
	
$("#obj1362").trigger('SCEventShow');
$("#obj1374").trigger('SCEventShow');
$("#obj1804").trigger('SCEventShow');
$("#obj1335").trigger('SCEventShow');
$("#obj3246").trigger('SCEventShow');
$("#obj1356").trigger('SCEventShow');
$("#obj1359").trigger('SCEventShow');
$("#obj1353").trigger('SCEventShow');
$("#obj1337").trigger('SCEventShow');
$("#obj1347").trigger('SCEventShow');
	
});