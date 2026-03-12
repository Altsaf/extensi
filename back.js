let webs = []

function addBlock(site) {

    webs.push(site)

    let rule = {
        id: webs.length,
        priority: 1,
        action: { type: "block" },
        condition: {
            urlFilter: site,
            resourceTypes: ["main_frame"]
        }
    }

    chrome.declarativeNetRequest.updateDynamicRules({
        addRules: [rule],
        removeRuleIds: []
    })
}