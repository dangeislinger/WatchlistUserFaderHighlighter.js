// Fades or highlights a specified user's edits on the watchlist. Backlink: [[User:Widgetkid/WatchlistUserFaderHighlighter.js]]

// NOTE: Future changes to the Wikipedia layout may break this script.

// Everything is wrapped in a function so this script can be loaded several times
// (once per user) from common.js without the copies colliding with each other.
( function () {
	var DEFAULT_TEXT_COLOR = '#333333';
	var DEFAULT_BG_COLOR = '#101418';

	// Read the parameters (WARNING: document.currentScript does not work on Internet Explorer).
	// This must happen right away, not inside the document-ready callback.
	if ( !document.currentScript ) {
		return;
	}
	var params = new URL( document.currentScript.src, location.href ).searchParams;

	function normalizeName( name ) {
		return name.replace( /_/g, ' ' ).trim().toLowerCase();
	}

	// Accepts hex without the "#" (333333), hex with it (%23333333), and named or
	// functional CSS colors (gray, rgb(51,51,51)). Invalid values use the default.
	function parseColor( raw, fallback ) {
		if ( !raw ) {
			return fallback;
		}
		raw = raw.trim();
		if ( /^([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test( raw ) ) {
			raw = '#' + raw;
		}
		return ( window.CSS && CSS.supports( 'color', raw ) ) ? raw : fallback;
	}

	var usernameParam = params.get( 'username' );
	if ( !usernameParam ) {
		return;
	}
	var target = normalizeName( usernameParam );
	var textColor = parseColor( params.get( 'textcolor' ), DEFAULT_TEXT_COLOR );
	var bgColor = parseColor( params.get( 'bgcolor' ), DEFAULT_BG_COLOR );

	// Background goes on the element itself; text color is forced on everything inside
	// it (links, diff sizes, tags, etc). Inner backgrounds are cleared so highlights
	// added by other scripts don't poke through the faded line.
	function applyStyle( el ) {
		el.style.setProperty( 'background-color', bgColor, 'important' );
		el.style.setProperty( 'color', textColor, 'important' );
		var descendants = el.querySelectorAll( '*' );
		for ( var i = 0; i < descendants.length; i++ ) {
			descendants[i].style.setProperty( 'color', textColor, 'important' );
			descendants[i].style.setProperty( 'background-color', 'transparent', 'important' );
		}
	}

	// Fade the time (e.g. "20:06") wherever it lives in the row, without depending on
	// class names: as a link, in a known time class, or as bare text in a cell.
	var TIME_RE = /^\s*\d{1,2}:\d{2}\s*$/;
	function fadeTime( row ) {
		var cands = row.querySelectorAll( '.mw-enhanced-rc-time, .mw-changeslist-date, a' );
		var i;
		for ( i = 0; i < cands.length; i++ ) {
			var el = cands[i];
			var isTimeClass = el.classList.contains( 'mw-enhanced-rc-time' ) ||
				el.classList.contains( 'mw-changeslist-date' );
			if ( ( isTimeClass || TIME_RE.test( el.textContent ) ) &&
				!el.closest( '.comment, .mw-changeslist-comment' ) ) {
				applyStyle( el );
			}
		}
		var walker = document.createTreeWalker( row, NodeFilter.SHOW_TEXT );
		var textNodes = [];
		while ( walker.nextNode() ) {
			var node = walker.currentNode;
			if ( TIME_RE.test( node.nodeValue ) &&
				!node.parentNode.closest( '.comment, .mw-changeslist-comment' ) ) {
				textNodes.push( node );
			}
		}
		for ( i = 0; i < textNodes.length; i++ ) {
			var span = document.createElement( 'span' );
			textNodes[i].parentNode.insertBefore( span, textNodes[i] );
			span.appendChild( textNodes[i] );
			applyStyle( span );
		}
	}

	$( document ).ready( function () {
		// Make sure the watchlist is opened
		if ( mw.config.get( 'wgPageName' ) !== 'Special:Watchlist' ) {
			return;
		}

		var names = document.querySelectorAll( 'a.mw-userlink bdi' );
		var matched = 0;
		var styled = 0;
		for ( var i = 0; i < names.length; i++ ) {
			var bdi = names[i];
			if ( normalizeName( bdi.textContent ) !== target ) {
				continue;
			}
			matched++;

			var userLink = bdi.closest( 'a' );
			var row = userLink && userLink.closest( 'tr, li' );
			if ( !row ) {
				continue;
			}

			// Only style lines for a single edit/log entry. Those rows contain the
			// (talk | contribs) tools. Collapsed group headers, which list editors like
			// "[User (2×)]", don't, so they are skipped. The individual rows inside an
			// expanded group do have them, so they get styled.
			if ( !row.querySelector( '.mw-usertoollinks' ) ) {
				continue;
			}

			styled++;
			if ( row.tagName === 'TR' ) {
				// Grouped ("enhanced") layout: style the time and the line text,
				// but leave the bullet / N / m / b marker cells alone.
				var parts = row.querySelectorAll( '.mw-enhanced-rc-time, .mw-changeslist-line-inner' );
				if ( parts.length ) {
					for ( var j = 0; j < parts.length; j++ ) {
						applyStyle( parts[j] );
					}
				} else {
					applyStyle( row );
				}
				fadeTime( row );
			} else {
				// Non-grouped layout: the list item holds the time and text.
				// Shrink it to the text so the background isn't full width.
				row.style.setProperty( 'width', 'fit-content' );
				applyStyle( row );
			}
		}
		console.log( '[WatchlistUserFaderHighlighter] ' + target + ': ' + matched + ' username matches, ' + styled + ' lines styled.' );
	} );
}() );
