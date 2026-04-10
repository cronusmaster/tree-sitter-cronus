/// @file CRONUS language grammar for tree-sitter
/// @author Zedd <cronus-lang>
/// @license MIT

module.exports = grammar({
  name: "cronus",

  extras: ($) => [/\s/, $.comment],

  rules: {
    source_file: ($) => repeat($._definition),

    _definition: ($) =>
      choice(
        $.app_block,
        $.entity_block,
        $.api_block,
        $.page_block,
        $.auth_block,
        $.style_block,
        $.layout_block,
        $.component_block,
        $.middleware_block,
        $.webhook_block,
        $.worker_block,
        $.deploy_block,
        $.define_block,
        $.import_statement,
        $.compose_block
      ),

    // ── Top-level blocks ──

    app_block: ($) =>
      seq("app", $.string, "{", repeat($._app_field), "}"),

    entity_block: ($) =>
      seq(
        "entity",
        $.identifier,
        optional("shared"),
        "{",
        repeat(choice($.field, $.transition_block, $.effect_block)),
        "}"
      ),

    api_block: ($) =>
      seq("api", $.route_path, "{", repeat($.api_route), "}"),

    page_block: ($) =>
      seq(
        "page",
        $.string,
        repeat($.colon_pair),
        optional(seq("requires", ":", $.identifier)),
        "{",
        repeat(choice($.page_field, $.section_block, $.use_directive)),
        "}"
      ),

    auth_block: ($) =>
      seq("auth", "{", repeat($._auth_field), "}"),

    style_block: ($) =>
      seq("style", "{", repeat($._style_field), "}"),

    layout_block: ($) =>
      seq("layout", $.identifier, "{", repeat($._layout_field), "}"),

    component_block: ($) =>
      seq("component", $.identifier, repeat($.colon_pair), "{", repeat($._component_field), "}"),

    middleware_block: ($) =>
      seq("middleware", $.identifier, "{", repeat($._middleware_field), "}"),

    webhook_block: ($) =>
      seq("webhook", $.identifier, "{", repeat($._webhook_field), "}"),

    worker_block: ($) =>
      seq("worker", $.identifier, "{", repeat($._worker_field), "}"),

    deploy_block: ($) =>
      seq("deploy", $.identifier, "{", repeat($._deploy_field), "}"),

    define_block: ($) =>
      seq("define", $.identifier, optional($.string), "{", repeat($.section_block), "}"),

    import_statement: ($) =>
      seq("import", $.identifier, "from", $.string),

    compose_block: ($) =>
      seq("compose", $.identifier, "{", repeat(choice($.use_directive, $.merge_directive)), "}"),

    // ── Fields ──

    field: ($) =>
      seq(
        $.identifier,
        choice(
          seq("->", $.identifier),
          seq(
            $.type_name,
            optional("!"),
            repeat(choice($.modifier, $.colon_pair, $.enum_values))
          )
        )
      ),

    type_name: ($) =>
      choice(
        "string", "text", "email", "url", "slug", "phone",
        "number", "money", "percentage", "boolean", "date",
        "ulid", "json", "enum", "ip"
      ),

    modifier: ($) =>
      choice(
        "required", "unique", "sensitive", "optional",
        "searchable", "index", "featured", "formatted", "array"
      ),

    enum_values: ($) =>
      seq("[", commaSep($.identifier), "]"),

    transition_block: ($) =>
      seq("transition", $.identifier, "{", repeat($.transition_rule), "}"),

    transition_rule: ($) =>
      seq($.identifier, "->", sepBy("|", $.identifier)),

    effect_block: ($) =>
      seq("on", $.identifier, optional($.identifier), "{", repeat($._statement), "}"),

    // ── Sections ──

    section_block: ($) =>
      seq("section", $.section_type, repeat($.colon_pair), "{", repeat($._section_field), "}"),

    section_type: ($) => $.identifier,

    _section_field: ($) =>
      choice(
        $.page_field,
        $.binding,
        $.action_block,
        $.item,
        $.plan
      ),

    binding: ($) =>
      seq("bind", $.identifier, "{", repeat(choice($.query_clause, $.colon_pair)), "}"),

    query_clause: ($) =>
      seq(
        choice("query", "aggregate"),
        choice("all", "one", "count", "sum", "avg", "min", "max"),
        repeat(choice($.where_clause, $.order_clause, $.colon_pair))
      ),

    where_clause: ($) =>
      seq("where", $.identifier, $.operator, $.value),

    order_clause: ($) =>
      seq("order", $.identifier, optional(choice("asc", "desc"))),

    operator: ($) =>
      choice("eq", "ne", "gt", "gte", "lt", "lte", "contains", "startswith"),

    action_block: ($) =>
      seq("on", $.identifier, optional($.colon_pair), "{", repeat($._action_instruction), "}"),

    _action_instruction: ($) =>
      choice(
        $.create_action,
        $.delete_action,
        $.set_action,
        $.toast_action,
        $.navigate_action,
        $.refresh_action,
        $.validate_action,
        $.open_action,
        $.close_action,
        $.call_action
      ),

    create_action: ($) => seq("create", $.identifier),
    delete_action: ($) => seq("delete", $.identifier, optional($.value)),
    set_action: ($) => seq("set", $.identifier, $.value),
    toast_action: ($) => seq("toast", $.string, optional($.identifier)),
    navigate_action: ($) => seq("navigate", $.string),
    refresh_action: ($) => "refresh",
    validate_action: ($) => "validate",
    open_action: ($) => seq("open", optional($.value)),
    close_action: ($) => "close",
    call_action: ($) => seq("call", $.identifier, optional(seq("{", repeat($.colon_pair), "}"))),

    item: ($) =>
      seq(
        "item",
        $.string,
        repeat($.colon_pair),
        optional(seq("{", repeat(choice($.string, $.item, $.colon_pair)), "}"))
      ),

    plan: ($) =>
      seq(
        "plan",
        $.string,
        repeat($.colon_pair),
        optional(seq("{", repeat(choice($.string, $.colon_pair)), "}"))
      ),

    // ── API routes ──

    api_route: ($) =>
      seq(
        $.identifier,
        $.http_method,
        $.route_path,
        repeat($.colon_pair)
      ),

    http_method: ($) => choice("GET", "POST", "PATCH", "PUT", "DELETE", "HEAD", "OPTIONS"),

    // ── Sub-block fields ──

    _app_field: ($) => choice($.page_field, $.constitution_block, $.colon_pair),
    _auth_field: ($) => choice($.page_field, $.colon_pair),
    _style_field: ($) => choice($.page_field, $.colon_pair),
    _layout_field: ($) => choice($.page_field, $.sidebar_block, $.topbar_block, $.colon_pair),
    _component_field: ($) => choice($.page_field, $.section_block, $.item, $.colon_pair),
    _middleware_field: ($) => choice($.page_field, $.colon_pair),
    _webhook_field: ($) => choice($.page_field, $.colon_pair),
    _worker_field: ($) => choice($.page_field, $.colon_pair),
    _deploy_field: ($) => choice($.page_field, $.colon_pair),

    constitution_block: ($) =>
      seq("constitution", "{", repeat(choice($.must_rule, $.never_rule)), "}"),

    must_rule: ($) => seq("must", $.string),
    never_rule: ($) => seq("never", $.string),

    sidebar_block: ($) =>
      seq("sidebar", "{", repeat($.nav_item), "}"),

    topbar_block: ($) =>
      seq("topbar", "{", repeat($.nav_item), "}"),

    nav_item: ($) =>
      seq($.string, "->", $.string, repeat($.colon_pair)),

    use_directive: ($) => seq("use", $.identifier),
    merge_directive: ($) => seq("merge", $.identifier, optional(seq("{", repeat($.colon_pair), "}"))),

    page_field: ($) =>
      seq($.identifier, choice($.string, $.number, $.identifier, $.colon_pair)),

    _statement: ($) =>
      choice(
        seq("log", $.string),
        seq("notify", $.string, $.string, optional($.string))
      ),

    // ── Primitives ──

    colon_pair: ($) =>
      seq($.identifier, ":", choice($.string, $.number, $.identifier, $.route_path)),

    value: ($) => choice($.string, $.number, $.identifier, $.route_path),

    string: ($) => seq('"', /[^"]*/, '"'),

    number: ($) => /\d+(\.\d+)?/,

    identifier: ($) => /[a-zA-Z_][a-zA-Z0-9_-]*/,

    route_path: ($) => /\/[a-zA-Z0-9_/:.*-]*/,

    comment: ($) => token(seq("#", /.*/)),
  },
});

function commaSep(rule) {
  return optional(seq(rule, repeat(seq(",", rule)), optional(",")));
}

function sepBy(separator, rule) {
  return seq(rule, repeat(seq(separator, rule)));
}
