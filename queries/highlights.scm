; CRONUS tree-sitter highlights

; Top-level keywords
(app_block "app" @keyword)
(entity_block "entity" @keyword)
(api_block "api" @keyword)
(page_block "page" @keyword)
(auth_block "auth" @keyword)
(style_block "style" @keyword)
(layout_block "layout" @keyword)
(component_block "component" @keyword)
(middleware_block "middleware" @keyword)
(webhook_block "webhook" @keyword)
(worker_block "worker" @keyword)
(deploy_block "deploy" @keyword)
(define_block "define" @keyword)
(import_statement "import" @keyword)
(import_statement "from" @keyword)
(compose_block "compose" @keyword)
(use_directive "use" @keyword)
(merge_directive "merge" @keyword)

; Section
(section_block "section" @keyword)
(section_type) @type

; Binding
(binding "bind" @keyword)
(query_clause "query" @keyword)
(query_clause "aggregate" @keyword)
(query_clause ["all" "one" "count" "sum" "avg" "min" "max"] @constant.builtin)
(where_clause "where" @keyword)
(order_clause "order" @keyword)
["asc" "desc"] @constant.builtin

; Actions
(action_block "on" @keyword)
(effect_block "on" @keyword)
(create_action "create" @function)
(delete_action "delete" @function)
(set_action "set" @function)
(toast_action "toast" @function)
(navigate_action "navigate" @function)
(refresh_action) @function
(validate_action) @function
(call_action "call" @function)

; Constitution
(constitution_block "constitution" @keyword)
(must_rule "must" @keyword)
(never_rule "never" @keyword)

; Transitions
(transition_block "transition" @keyword)
(transition_rule "->" @operator)

; Types
(type_name) @type
(modifier) @attribute
(field "->" @operator)
"!" @punctuation.special

; HTTP methods
(http_method) @constant

; Operators
(operator) @operator

; Primitives
(string) @string
(number) @number
(comment) @comment
(route_path) @string.special
(identifier) @variable

; Colon pairs
(colon_pair (identifier) @property ":" @punctuation.delimiter)

; Navigation
(nav_item "->" @operator)

; Layout
(sidebar_block "sidebar" @keyword)
(topbar_block "topbar" @keyword)

; Items
(item "item" @keyword)
(plan "plan" @keyword)

; Builtins
["true" "false" "shared" "required"] @constant.builtin
["jwt" "public" "admin" "dark" "light"] @constant.builtin
