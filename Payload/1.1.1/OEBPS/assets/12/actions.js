pubcoder.projectID = pubcoder.projectID || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.id = pubcoder.project.id || "142B4FE93BFD47DB849CF548272DBCA6";
pubcoder.project.title = pubcoder.project.title || "ཀུན་བཟང་དང་བདེ་ཆེན།";
pubcoder.page.id = pubcoder.page.id || 1247;
pubcoder.page.title = pubcoder.page.title || "12";
pubcoder.page.number = pubcoder.page.number || 12;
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
var obj1305_onTap_activeActionGroupIndex = -1;
var obj1305_onTap_runningActionsCount = 0;
var obj1305_onTap_loopCount = 0;
var obj1302_onTap_activeActionGroupIndex = -1;
var obj1302_onTap_runningActionsCount = 0;
var obj1302_onTap_loopCount = 0;
var obj1293_onTap_activeActionGroupIndex = -1;
var obj1293_onTap_runningActionsCount = 0;
var obj1293_onTap_loopCount = 0;
var obj1286_onTap_activeActionGroupIndex = -1;
var obj1286_onTap_runningActionsCount = 0;
var obj1286_onTap_loopCount = 0;
var obj1268_onTap_activeActionGroupIndex = -1;
var obj1268_onTap_runningActionsCount = 0;
var obj1268_onTap_loopCount = 0;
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
	
(function (){
	const objId = "obj1312";
	const config = {
		appdata: {
			statements: [
    {
        "index": "0",
        "text": "༡ ཨའི་གིས་ ཨ་ལུ་དགའ།",
        "isTrue": true
    },
    {
        "index": "1",
        "text": "༢ ཕྱག་སྙིགས་ལྡུམ་ར་ནང་བཀོ་དགོ",
        "isTrue": false
    },
    {
        "index": "2",
        "text": "༣ ནུ་གཅུང་བདག་འཛིན་འབད་དགོ",
        "isTrue": true
    },
    {
        "index": "3",
        "text": "༤ སློབ་གྲྭ་འདི་ ཁམས་ལོག་སི་སི་བཞག་དགོ",
        "isTrue": false
    }
]
,
			checksum: "26B33C1AED106A33B1AAF1B3D5D4D8D2",
			assessmentID: "truefalse1312",
			assessmentCategory: ""
		},
		options: {
			randomStatementsToDisplay: 0,
			labelTrue: "True",
			labelFalse: "False",
			revealCorrectAnswers: true,
			correctAnswerAccessibilityLabel : "(Correct Answer)",
			wrongAnswerAccessibilityLabel: "(Wrong Answer)",
			missingAnswerAccessibilityLabel : "(Missing Answer)"
		}
	};
	
	var controller = new SCTrueFalse(objId, config);
	pubcoder.controllers.SCTrueFalse = pubcoder.controllers.SCTrueFalse || {};
	pubcoder.controllers.SCTrueFalse[objId] = controller;
	pubcoder.controllers.all[objId] = controller;
})();
	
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
		
obj1305_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1305_onTap_activeActionGroupIndex = -1;
		$("#obj1305").trigger("obj1305_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1305) {
				console.warn("de-queueing event obj1305." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1305").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1305_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1307();
function goToPage_1307() {
	window.obj1305_onTap_runningActionsCount = obj1305_onTap_runningActionsCount + 1;
	$("#anchor94")[0].click();
	window.obj1305_onTap_runningActionsCount = window.obj1305_onTap_runningActionsCount - 1;
if (window.obj1305_onTap_runningActionsCount < 0) {
	window.obj1305_onTap_runningActionsCount = 0;
} else if (window.obj1305_onTap_runningActionsCount == 0) {
	obj1305_onTap_actionGroup1();
}
}






















};
obj1305_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1305_onTap_activeActionGroupIndex = -1;
		$("#obj1305").trigger("obj1305_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1305) {
				console.warn("de-queueing event obj1305." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1305").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1305_onTap_activeActionGroupIndex = 1;
	























};
obj1302_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1302_onTap_activeActionGroupIndex = -1;
		$("#obj1302").trigger("obj1302_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1302) {
				console.warn("de-queueing event obj1302." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1302").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1302_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1304();
function goToPage_1304() {
	window.obj1302_onTap_runningActionsCount = obj1302_onTap_runningActionsCount + 1;
	$("#anchor95")[0].click();
	window.obj1302_onTap_runningActionsCount = window.obj1302_onTap_runningActionsCount - 1;
if (window.obj1302_onTap_runningActionsCount < 0) {
	window.obj1302_onTap_runningActionsCount = 0;
} else if (window.obj1302_onTap_runningActionsCount == 0) {
	obj1302_onTap_actionGroup1();
}
}






















};
obj1302_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1302_onTap_activeActionGroupIndex = -1;
		$("#obj1302").trigger("obj1302_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1302) {
				console.warn("de-queueing event obj1302." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1302").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1302_onTap_activeActionGroupIndex = 1;
	























};
obj1293_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1293_onTap_activeActionGroupIndex = -1;
		$("#obj1293").trigger("obj1293_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1293) {
				console.warn("de-queueing event obj1293." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1293").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1293_onTap_activeActionGroupIndex = 0;
	

//	action: show 
//	selector: #obj2334
(function(){
	window.obj1293_onTap_runningActionsCount = obj1293_onTap_runningActionsCount + 1;

	var selector = "#obj2334";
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
					window.obj1293_onTap_runningActionsCount = window.obj1293_onTap_runningActionsCount - 1;
if (window.obj1293_onTap_runningActionsCount < 0) {
	window.obj1293_onTap_runningActionsCount = 0;
} else if (window.obj1293_onTap_runningActionsCount == 0) {
	obj1293_onTap_actionGroup1();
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
				window.obj1293_onTap_runningActionsCount = window.obj1293_onTap_runningActionsCount - 1;
if (window.obj1293_onTap_runningActionsCount < 0) {
	window.obj1293_onTap_runningActionsCount = 0;
} else if (window.obj1293_onTap_runningActionsCount == 0) {
	obj1293_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1293_onTap_actionGroup1 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1293_onTap_activeActionGroupIndex = -1;
		$("#obj1293").trigger("obj1293_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1293) {
				console.warn("de-queueing event obj1293." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1293").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1293_onTap_activeActionGroupIndex = 1;
	




//	action: playMovie
//	target: obj2334 
playMovie_1296();
function playMovie_1296() {
	window.obj1293_onTap_runningActionsCount = obj1293_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2334")[0];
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
		    window.obj1293_onTap_runningActionsCount = window.obj1293_onTap_runningActionsCount - 1;
if (window.obj1293_onTap_runningActionsCount < 0) {
	window.obj1293_onTap_runningActionsCount = 0;
} else if (window.obj1293_onTap_runningActionsCount == 0) {
	obj1293_onTap_actionGroup2();
}
		};
		// myVideo.addEventListener('pause', actionEnded, false);
		myVideo.addEventListener('ended', actionEnded, false);
	} else {
		window.obj1293_onTap_runningActionsCount = window.obj1293_onTap_runningActionsCount - 1;
if (window.obj1293_onTap_runningActionsCount < 0) {
	window.obj1293_onTap_runningActionsCount = 0;
} else if (window.obj1293_onTap_runningActionsCount == 0) {
	obj1293_onTap_actionGroup2();
}
	}
}



















};
obj1293_onTap_actionGroup2 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1293_onTap_activeActionGroupIndex = -1;
		$("#obj1293").trigger("obj1293_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1293) {
				console.warn("de-queueing event obj1293." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1293").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1293_onTap_activeActionGroupIndex = 2;
	

//	action: hide
//	selector: obj#obj1293 
hide_1297();
function hide_1297() {
	var selector = "#obj1293";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1293_onTap_runningActionsCount = obj1293_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1293_onTap_runningActionsCount = window.obj1293_onTap_runningActionsCount - 1;
if (window.obj1293_onTap_runningActionsCount < 0) {
	window.obj1293_onTap_runningActionsCount = 0;
} else if (window.obj1293_onTap_runningActionsCount == 0) {
	obj1293_onTap_actionGroup3();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1297(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1293_onTap_runningActionsCount = window.obj1293_onTap_runningActionsCount - 1;
if (window.obj1293_onTap_runningActionsCount < 0) {
	window.obj1293_onTap_runningActionsCount = 0;
} else if (window.obj1293_onTap_runningActionsCount == 0) {
	obj1293_onTap_actionGroup3();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}






















};
obj1293_onTap_actionGroup3 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1293_onTap_activeActionGroupIndex = -1;
		$("#obj1293").trigger("obj1293_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1293) {
				console.warn("de-queueing event obj1293." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1293").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1293_onTap_activeActionGroupIndex = 3;
	

//	action: show 
//	selector: #obj1286
(function(){
	window.obj1293_onTap_runningActionsCount = obj1293_onTap_runningActionsCount + 1;

	var selector = "#obj1286";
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
					window.obj1293_onTap_runningActionsCount = window.obj1293_onTap_runningActionsCount - 1;
if (window.obj1293_onTap_runningActionsCount < 0) {
	window.obj1293_onTap_runningActionsCount = 0;
} else if (window.obj1293_onTap_runningActionsCount == 0) {
	obj1293_onTap_actionGroup4();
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
				window.obj1293_onTap_runningActionsCount = window.obj1293_onTap_runningActionsCount - 1;
if (window.obj1293_onTap_runningActionsCount < 0) {
	window.obj1293_onTap_runningActionsCount = 0;
} else if (window.obj1293_onTap_runningActionsCount == 0) {
	obj1293_onTap_actionGroup4();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();





















};
obj1293_onTap_actionGroup4 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1293_onTap_activeActionGroupIndex = -1;
		$("#obj1293").trigger("obj1293_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1293) {
				console.warn("de-queueing event obj1293." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1293").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1293_onTap_activeActionGroupIndex = 4;
	























};
obj1286_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1286_onTap_activeActionGroupIndex = -1;
		$("#obj1286").trigger("obj1286_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1286) {
				console.warn("de-queueing event obj1286." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1286").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1286_onTap_activeActionGroupIndex = 0;
	

//	action: hide
//	selector: obj#obj2334 
hide_1289();
function hide_1289() {
	var selector = "#obj2334";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1286_onTap_runningActionsCount = obj1286_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1286_onTap_runningActionsCount = window.obj1286_onTap_runningActionsCount - 1;
if (window.obj1286_onTap_runningActionsCount < 0) {
	window.obj1286_onTap_runningActionsCount = 0;
} else if (window.obj1286_onTap_runningActionsCount == 0) {
	obj1286_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1289(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1286_onTap_runningActionsCount = window.obj1286_onTap_runningActionsCount - 1;
if (window.obj1286_onTap_runningActionsCount < 0) {
	window.obj1286_onTap_runningActionsCount = 0;
} else if (window.obj1286_onTap_runningActionsCount == 0) {
	obj1286_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: hide
//	selector: obj#obj1286 
hide_1290();
function hide_1290() {
	var selector = "#obj1286";
	$(selector).removeClass("animated bounce flash pulse rubberBand shake headShake swing tada wobble jello bounceIn bounceInDown bounceInLeft bounceInRight bounceInUp bounceOut bounceOutDown bounceOutLeft bounceOutRight bounceOutUp fadeIn fadeInDown fadeInDownBig fadeInLeft fadeInLeftBig fadeInRight fadeInRightBig fadeInUp fadeInUpBig fadeOut fadeOutDown fadeOutDownBig fadeOutLeft fadeOutLeftBig fadeOutRight fadeOutRightBig fadeOutUp fadeOutUpBig flipInX flipInY flipOutX flipOutY lightSpeedIn lightSpeedOut rotateIn rotateInDownLeft rotateInDownRight rotateInUpLeft rotateInUpRight rotateOut rotateOutDownLeft rotateOutDownRight rotateOutUpLeft rotateOutUpRight hinge jackInTheBox rollIn rollOut zoomIn zoomInDown zoomInLeft zoomInRight zoomInUp zoomOut zoomOutDown zoomOutLeft zoomOutRight zoomOutUp slideInDown slideInLeft slideInRight slideInUp slideOutDown slideOutLeft slideOutRight slideOutUp heartBeat");
	
	window.obj1286_onTap_runningActionsCount = obj1286_onTap_runningActionsCount + 1;
	
	var animationType = "";
	var animationDurationMs = 1000;
	var animationIterationCount = "1";
	if ($(selector).css("display") == "none" || animationType == "" || animationDurationMs == 0) {
		setTimeout(function() {
			$(selector).css("display", "none");
			window.obj1286_onTap_runningActionsCount = window.obj1286_onTap_runningActionsCount - 1;
if (window.obj1286_onTap_runningActionsCount < 0) {
	window.obj1286_onTap_runningActionsCount = 0;
} else if (window.obj1286_onTap_runningActionsCount == 0) {
	obj1286_onTap_actionGroup1();
}
		}, 1);
		return;
	};
	$(selector).css("animation-duration", animationDurationMs + "ms");
	$(selector).css("animation-iteration-count", animationIterationCount);
	if ($(selector).attr("sccurrentanimation") != null) {
		$(selector).trigger("animationend", $(selector).attr("sccurrentanimation"));
		setTimeout(hide_1290(), 100);
		return;
	}
	setTimeout(function() {
		$(selector).css("display", "none");
		window.obj1286_onTap_runningActionsCount = window.obj1286_onTap_runningActionsCount - 1;
if (window.obj1286_onTap_runningActionsCount < 0) {
	window.obj1286_onTap_runningActionsCount = 0;
} else if (window.obj1286_onTap_runningActionsCount == 0) {
	obj1286_onTap_actionGroup1();
}
	}, animationDurationMs);
	$(selector).addClass("animated " + animationType);
}
//	action: show 
//	selector: #obj1293
(function(){
	window.obj1286_onTap_runningActionsCount = obj1286_onTap_runningActionsCount + 1;

	var selector = "#obj1293";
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
					window.obj1286_onTap_runningActionsCount = window.obj1286_onTap_runningActionsCount - 1;
if (window.obj1286_onTap_runningActionsCount < 0) {
	window.obj1286_onTap_runningActionsCount = 0;
} else if (window.obj1286_onTap_runningActionsCount == 0) {
	obj1286_onTap_actionGroup1();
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
				window.obj1286_onTap_runningActionsCount = window.obj1286_onTap_runningActionsCount - 1;
if (window.obj1286_onTap_runningActionsCount < 0) {
	window.obj1286_onTap_runningActionsCount = 0;
} else if (window.obj1286_onTap_runningActionsCount == 0) {
	obj1286_onTap_actionGroup1();
}
			}
			$(element).trigger('SCEventShow');
		}, animationDurationMs);
	
		$(element).addClass("animated " + animationType);
		$(element).css("display", "block");
	}
})();



//	action: stopMovie 
//	target: obj2334 
stopMovie_1288();
function stopMovie_1288() {
	window.obj1286_onTap_runningActionsCount = obj1286_onTap_runningActionsCount + 1;
	var myVideo = $("#obj2334")[0];
	myVideo.pause();
	window.obj1286_onTap_runningActionsCount = window.obj1286_onTap_runningActionsCount - 1;
if (window.obj1286_onTap_runningActionsCount < 0) {
	window.obj1286_onTap_runningActionsCount = 0;
} else if (window.obj1286_onTap_runningActionsCount == 0) {
	obj1286_onTap_actionGroup1();
}
}


















};
obj1286_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1286_onTap_activeActionGroupIndex = -1;
		$("#obj1286").trigger("obj1286_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1286) {
				console.warn("de-queueing event obj1286." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1286").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1286_onTap_activeActionGroupIndex = 1;
	























};
obj1268_onTap_actionGroup0 = function(){
	isLastActionGroup = false;
	if (isLastActionGroup) {
		window.obj1268_onTap_activeActionGroupIndex = -1;
		$("#obj1268").trigger("obj1268_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1268) {
				console.warn("de-queueing event obj1268." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1268").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1268_onTap_activeActionGroupIndex = 0;
	
//	action: goToPage
goToPage_1270();
function goToPage_1270() {
	window.obj1268_onTap_runningActionsCount = obj1268_onTap_runningActionsCount + 1;
	$("#anchor96")[0].click();
	window.obj1268_onTap_runningActionsCount = window.obj1268_onTap_runningActionsCount - 1;
if (window.obj1268_onTap_runningActionsCount < 0) {
	window.obj1268_onTap_runningActionsCount = 0;
} else if (window.obj1268_onTap_runningActionsCount == 0) {
	obj1268_onTap_actionGroup1();
}
}






















};
obj1268_onTap_actionGroup1 = function(){
	isLastActionGroup = true;
	if (isLastActionGroup) {
		window.obj1268_onTap_activeActionGroupIndex = -1;
		$("#obj1268").trigger("obj1268_onTap_ended");
		
		for (var i = 0; i < pubcoder.queuedEvents.length; i++) {
			const evt = pubcoder.queuedEvents[i];
			if (evt.senderObjectId == 1268) {
				console.warn("de-queueing event obj1268." + evt.eventName);
				pubcoder.queuedEvents.splice(i, 1);
				$("#obj1268").trigger(evt.eventName);
				return;
			}
		}
		return;
	}
	window.obj1268_onTap_activeActionGroupIndex = 1;
	























};
		
		/*
		 *
	 	 *  Events
	 	 *
	 	 */
		











































/*
 *
 *   obj1305: Event Touch Down
 *
 */
$("#obj1305").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1305_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1305_onTap is still running");
	return;
}
var obj1305_onTap_runningActionsCount = 0;
var obj1305_onTap_loopCount = 0;
obj1305_onTap_actionGroup0();
});










/*
 *
 *   obj1302: Event Touch Down
 *
 */
$("#obj1302").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1302_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1302_onTap is still running");
	return;
}
var obj1302_onTap_runningActionsCount = 0;
var obj1302_onTap_loopCount = 0;
obj1302_onTap_actionGroup0();
});










/*
 *
 *   obj1293: Event Touch Down
 *
 */
$("#obj1293").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1293_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1293_onTap is still running");
	return;
}
var obj1293_onTap_runningActionsCount = 0;
var obj1293_onTap_loopCount = 0;
obj1293_onTap_actionGroup0();
});










/*
 *
 *   obj1286: Event Touch Down
 *
 */
$("#obj1286").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1286_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1286_onTap is still running");
	return;
}
var obj1286_onTap_runningActionsCount = 0;
var obj1286_onTap_loopCount = 0;
obj1286_onTap_actionGroup0();
});




















/*
 *
 *   obj1268: Event Touch Down
 *
 */
$("#obj1268").bind(PubCoder.Events.Tap + " keydown", function(event) {
	if (event.type === "keydown" && event.key !== "Enter") return;
	event.preventDefault();
	if (window.obj1268_onTap_activeActionGroupIndex != -1) {
	console.warn("action list window.obj1268_onTap is still running");
	return;
}
var obj1268_onTap_runningActionsCount = 0;
var obj1268_onTap_loopCount = 0;
obj1268_onTap_actionGroup0();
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
	
$("#obj1310").trigger('SCEventShow');
$("#obj1312").trigger('SCEventShow');
$("#obj1264").trigger('SCEventShow');
$("#obj1305").trigger('SCEventShow');
$("#obj1302").trigger('SCEventShow');
$("#obj1293").trigger('SCEventShow');
$("#obj1299").trigger('SCEventShow');
$("#obj1268").trigger('SCEventShow');
	
});