mw.loader.using('mediawiki.util').then(function () {
    if (mw.config.get('wgCanonicalSpecialPageName') !== 'Watchlist') {
        return;
    }

    function markRevdel($content) {
        // Try several possible row selectors
        var rows = $content.querySelectorAll(
            '.mw-changeslist-line, .mw-enhanced-rc, li, tr'
        );

        console.log('[Revdel] Found rows:', rows.length);

        rows.forEach(function (row) {
            // Try several possible comment selectors
            var comment =
                row.querySelector('.comment') ||
                row.querySelector('.mw-changeslist-comment') ||
                row.querySelector('.mw-changeslist-comment span') ||
                row.querySelector('.comment span');

            if (comment) {
                var text = comment.textContent || '';
                if (/Image Revdel/i.test(text)) {
                    console.log('[Revdel] Match:', text.trim(), row);
                    row.classList.add('revdel-image');
                }
            }
        });
    }

    // Run once on initial content
    mw.hook('wikipage.content').add(function ($content) {
        // $content is a jQuery object; get the DOM node
        var node = $content[0] || document;
        markRevdel(node);
    });
});
importScript( 'User:DannyS712/SATG.js' );
importScript( 'User:Danski454/stubsearch.js' ); // Backlink: [[User:Danski454/stubsearch.js]]
importScript('User:Novem Linguae/Scripts/CiteHighlighter.js'); // Backlink: [[User:Novem Linguae/Scripts/CiteHighlighter.js]]
/* 2026-02-17: Removing XFD Participation tool: https://en.wikipedia.org/wiki/User:Awesome_Aasim/xfdvote
	importScript('User:Awesome Aasim/xfdvote.js'); // Backlink: [[User:Awesome Aasim/xfdvote.js]] */
importScript('User:The Earwig/copyvios.js'); // Backlink: [[User:The Earwig/copyvios.js]]
// importScript('User:Schminnte/PageCuration.js'); // Backlink: [[User:Schminnte/PageCuration.js]]
importScript('User:MPGuy2824/MoveToDraft.js'); // Backlink: [[User:MPGuy2824/MoveToDraft.js]]
importScript('User:PrimeHunter/Source links.js'); // Backlink: [[User:PrimeHunter/Source links.js]]
importScript('User:Enterprisey/delsort.js'); // Backlink: [[User:Enterprisey/delsort.js]]
importScript('User:Novem Linguae/Scripts/DetectSNG.js'); // Backlink: [[User:Novem Linguae/Scripts/DetectSNG.js]]
importScript('User:Novem Linguae/Scripts/ReviewStatus.js'); // Backlink: [[User:Novem Linguae/Scripts/ReviewStatus.js]]
importScript('User:Eejit43/scripts/redirect-helper.js'); // Backlink: [[User:Eejit43/scripts/redirect-helper.js]]

//mw.loader.load('/w/index.php?title=User:Panamitsu/script/Watchlist User Mute.js&action=raw&ctype=text/javascript&username=Jevansen'); // Mute a certain user from watchlist. Backlink: [[User:Panamitsu/script/Watchlist User Mute.js]]

// MY CUSTOM SCRIPTS
// importScript('User:Widgetkid/HideXFDcloser.js'); // Backlink: [[User:Widgetkid/HideXFDcloser.js]]
importScript('User:Scaledish/Scripts/404.js'); // Backlink: [[User:Scaledish/Scripts/404.js]]
importScript('User:Polygnotus/DuplicateReferences.js'); // Backlink: [[User:Polygnotus/DuplicateReferences.js]]
importScript('User:Shubinator/DYKcheck.js'); // Backlink: [[User:Shubinator/DYKcheck.js]]
importScript('User:Daniel Quinlan/Scripts/Catatonic.js'); // Backlink: [[User:Daniel Quinlan/Scripts/Catatonic.js]]
importScript('User:SD0001/easy-merge.js'); // Backlink: [[User:SD0001/easy-merge.js]]
importScript('User:Widgetkid/sandbox/RecordingCover.js'); // Backlink: [[User:Widgetkid/sandbox/RecordingCover.js]]
importScript('User:Widgetkid/sandbox/NeedsInfoboxRemover.js'); // Backlink: [[User:Widgetkid/sandbox/NeedsInfoboxRemover.js]]
mw.loader.load('/w/index.php?title=User:Widgetkid/sandbox/faderHighlight.js&action=raw&ctype=text/javascript&username=ENTER_USERNAME_HERE&textcolor=333333&bgcolor=101418'); // Fade a certain user on the watchlist. Backlink: [[User:Widgetkid/sandbox/faderHighlight.js]]
