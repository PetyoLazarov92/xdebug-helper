$(function() {
	var ideKey = "XDEBUG_ECLIPSE";
	var traceTrigger = ideKey;
	var profileTrigger = ideKey;

	// Get settings from chrome.storage
	chrome.storage.local.get(['xdebugIdeKey', 'xdebugTraceTrigger', 'xdebugProfileTrigger'], function(result) {
		if (result.xdebugIdeKey) {
			ideKey = result.xdebugIdeKey;
		}

		if (result.xdebugTraceTrigger) {
			traceTrigger = result.xdebugTraceTrigger;
		}

		if (result.xdebugProfileTrigger) {
			profileTrigger = result.xdebugProfileTrigger;
		}

		// Request the current state from the active tab
		chrome.tabs.query({ active: true, currentWindow: true }, function(tabs)
		{
			chrome.tabs.sendMessage(
					tabs[0].id,
					{
						cmd: "getStatus",
						idekey: ideKey,
						traceTrigger: traceTrigger,
						profileTrigger: profileTrigger
					},
					function(response)
					{
						if (chrome.runtime.lastError) {
							console.log("Error: ", chrome.runtime.lastError);
							return;
						}
						
						if (response && response.status !== undefined) {
							// Highlight the correct option
							$('a[data-status="' + response.status + '"]').addClass("active");
						}
					}
				);
		});
	});

	// Attach handler when user clicks on
	$("a").on("click", function(eventObject) {
		var newStatus = $(this).data("status");

		// Get current settings and set the new state on the active tab
		chrome.storage.local.get(['xdebugIdeKey', 'xdebugTraceTrigger', 'xdebugProfileTrigger'], function(result) {
			var currentIdeKey = result.xdebugIdeKey || "XDEBUG_ECLIPSE";
			var currentTraceTrigger = result.xdebugTraceTrigger || currentIdeKey;
			var currentProfileTrigger = result.xdebugProfileTrigger || currentIdeKey;

			chrome.tabs.query({ active: true, currentWindow: true }, function(tabs)
			{
				chrome.tabs.sendMessage(
					tabs[0].id,
					{
						cmd: "setStatus",
						status: newStatus,
						idekey: currentIdeKey,
						traceTrigger : currentTraceTrigger,
						profileTrigger : currentProfileTrigger
					},
					function(response)
					{
						if (chrome.runtime.lastError) {
							console.log("Error: ", chrome.runtime.lastError);
							window.close();
							return;
						}
						
						if (response && response.status !== undefined) {
							// Send message to background script to update icon
							chrome.runtime.sendMessage({
								cmd: "updateIcon",
								status: response.status,
								tabId: tabs[0].id
							});
						}
						
						window.close();
					}
				);
			});
		});
	});

	// Shortcuts
	key("d", function() { $("#action-debug").click(); });
	key("p", function() { $("#action-profile").click(); });
	key("t", function() { $("#action-trace").click(); });
	key("s", function() { $("#action-disable").click(); });
	key("space,enter", function() { $("a:focus").click(); });
	key("down,right", function()
	{
		var current = $(".action:focus");
		if (current.length === 0)
		{
			$(".action:first").focus();
		}
		else
		{
			current.parent().next().find("a").focus();
		}
	});
	key("up,left", function()
	{
		var current = $(".action:focus");
		if (current.length === 0)
		{
			$(".action:last").focus();
		}
		else
		{
			current.parent().prev().find("a").focus();
		}
	});

	// Bit of a hack to prevent Chrome from focussing the first option automaticly
	$("a").on("focus", function()
	{
		$(this).blur();
		$("a").off("focus");
	});
});
