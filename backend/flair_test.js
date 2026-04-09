const axios = require('axios');
(async () => {
    let after = null;
    const flairMap = {};
    for (let i = 0; i < 5; i++) {
        const url = 'https://www.reddit.com/r/BCNEnglishSpeakers/search.json?q=flair_name%3ANews&restrict_sr=on';
        try {
            const res = await axios.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
            const posts = res.data.data.children;
            for (const p of posts) {
                if (p.data.link_flair_text && p.data.link_flair_template_id) {
                    flairMap[p.data.link_flair_text] = p.data.link_flair_template_id;
                }
            }
            after = res.data.data.after;
            if (!after) break;
        } catch (e) { console.error('Err', e.message); break; }
        await new Promise(r => setTimeout(r, 1000));
    }
    console.log(JSON.stringify(flairMap, null, 2));
})();
