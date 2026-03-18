function save_options()
{
	chrome.storage.local.set({
		'xdebugIdeKey': document.getElementById("idekey").value,
		'xdebugTraceTrigger': document.getElementById("tracetrigger").value,
		'xdebugProfileTrigger': document.getElementById("profiletrigger").value
	});
}

function restore_options()
{
	chrome.storage.local.get(['xdebugIdeKey', 'xdebugTraceTrigger', 'xdebugProfileTrigger'], function(result) {
		// Restore IDE Key
		var idekey = result.xdebugIdeKey;

		if (!idekey)
		{
			idekey = "XDEBUG_ECLIPSE";
		}

		if (idekey == "XDEBUG_ECLIPSE" || idekey == "netbeans-xdebug" || idekey == "macgdbp" || idekey == "PHPSTORM")
		{
			$("#ide").val(idekey);
			$("#idekey").prop('disabled', true);
		}
		else
		{
			$("#ide").val("null");
			$("#idekey").prop('disabled', false);
		}
		$('#idekey').val(idekey);

		// Restore Trace Triggers
		var traceTrigger = result.xdebugTraceTrigger;
		if (traceTrigger !== undefined)	{
			$("#tracetrigger").val(traceTrigger);
		} else {
			$("#tracetrigger").val('');
		}

		// Restore Profile Triggers
		var profileTrigger = result.xdebugProfileTrigger;
		if (profileTrigger !== undefined)	{
			$("#profiletrigger").val(profileTrigger);
		} else {
			$("#profiletrigger").val('');
		}
	});
}

$(function()
{
	$("#ide").change(function ()
	{
		if ($("#ide").val() != "null")
		{
			$("#idekey").prop('disabled', true);
			$("#idekey").val($("#ide").val());

			save_options();
		}
		else
		{
			$("#idekey").prop('disabled', false);
		}
	});

	$("#idekey").change(save_options);

	$('.save-button').click(save_options);

	restore_options();
});
