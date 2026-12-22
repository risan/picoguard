//! The status page as source: what must hold for every version of it. `web_e2e` has the test
//! that the server sends this exact text.

use std::collections::BTreeSet;

const PAGE: &str = include_str!("../src/web/index.html");

/// Static bytes in the binary, no memory at run time. Raise it on purpose, not by accident.
const PAGE_BUDGET_BYTES: usize = 96 * 1024;

/// Every text between `start` and the next `end`.
fn between(start: &str, end: char) -> impl Iterator<Item = &str> {
    PAGE.split(start)
        .skip(1)
        .filter_map(move |rest| rest.split(end).next())
}

#[test]
fn the_page_is_small_and_self_contained() {
    assert!(
        PAGE.len() <= PAGE_BUDGET_BYTES,
        "the budget is {PAGE_BUDGET_BYTES} bytes, the page has {}",
        PAGE.len()
    );

    let icon = "<link rel=\"icon\" type=\"image/svg+xml\" href=\"/logo.svg\">";
    let logo = "<img src=\"/logo.svg\"";
    assert!(PAGE.contains(icon) && PAGE.contains(logo));
    let page = PAGE.replace(icon, "").replace(logo, "");

    for external in [
        "src=", "href=", "http://", "https://", "url(", "@import", "<link",
    ] {
        assert!(!page.contains(external), "the page refers to {external}");
    }
}

/// Names come from the network: the page never builds markup from them.
#[test]
fn the_page_writes_names_only_as_text() {
    for sink in [
        "innerHTML",
        "outerHTML",
        "insertAdjacentHTML",
        "document.write",
        "eval(",
        "new Function",
    ] {
        assert!(!PAGE.contains(sink), "{sink}");
    }
}

/// A renamed or removed element breaks the script only when that line runs.
#[test]
fn every_element_the_script_or_a_label_names_is_in_the_markup_once() {
    let mut ids = BTreeSet::new();
    for id in between(" id=\"", '"') {
        assert!(ids.insert(id), "two elements have the id {id}");
    }

    let named = between("$(\"", '"')
        .chain(between("aria-controls=\"", '"'))
        .chain(between("aria-labelledby=\"", '"'));
    for id in named {
        assert!(ids.contains(id), "no element has the id {id}");
    }
}

/// No element id equals a tab name, so opening a tab by its fragment never scrolls.
#[test]
fn a_tab_name_is_never_the_id_of_an_element() {
    let tabs: Vec<&str> = between("data-tab=\"", '"').collect();

    assert_eq!(tabs, ["dashboard", "log", "lists", "settings"]);
    for tab in tabs {
        assert!(PAGE.contains(&format!("data-panel=\"{tab}\"")), "{tab}");
        assert!(!PAGE.contains(&format!(" id=\"{tab}\"")), "{tab}");
    }
}
