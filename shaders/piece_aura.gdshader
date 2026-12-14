shader_type spatial;
render_mode unshaded, cull_disabled, blend_mix, depth_draw_opaque;

uniform sampler2D albedo_tex : source_color, filter_linear;
uniform vec4 aura_color : source_color = vec4(0.3, 0.8, 1.0, 1.0);
uniform float aura_intensity : hint_range(0.0, 2.0) = 0.0;
uniform float desperate_flare : hint_range(0.0, 1.0) = 0.0;
uniform float flash_white : hint_range(0.0, 1.0) = 0.0;
uniform float alpha_scale : hint_range(0.0, 1.0) = 1.0;
uniform float dissolve_amount : hint_range(0.0, 1.0) = 0.0;
uniform vec4 dissolve_edge_color : source_color = vec4(1.0, 0.55, 0.18, 1.0);

void vertex() {
	// Full spherical camera-facing billboard so pieces never look squashed or weird at high angles
	MODELVIEW_MATRIX = VIEW_MATRIX * mat4(
		INV_VIEW_MATRIX[0],
		INV_VIEW_MATRIX[1],
		INV_VIEW_MATRIX[2],
		MODEL_MATRIX[3]
	);
	MODELVIEW_MATRIX = MODELVIEW_MATRIX * mat4(
		vec4(length(MODEL_MATRIX[0].xyz), 0.0, 0.0, 0.0),
		vec4(0.0, length(MODEL_MATRIX[1].xyz), 0.0, 0.0),
		vec4(0.0, 0.0, length(MODEL_MATRIX[2].xyz), 0.0),
		vec4(0.0, 0.0, 0.0, 1.0)
	);
}

void fragment() {
	vec4 tex = texture(albedo_tex, UV);
	float a = tex.a * alpha_scale;

	// Edge glow sampling for aura
	float px = 0.025;
	float edge = 0.0;
	edge += texture(albedo_tex, UV + vec2(px, 0.0)).a;
	edge += texture(albedo_tex, UV - vec2(px, 0.0)).a;
	edge += texture(albedo_tex, UV + vec2(0.0, px)).a;
	edge += texture(albedo_tex, UV - vec2(0.0, px)).a;
	float outline = clamp(edge * 0.5 - tex.a, 0.0, 1.0);

	float pulse = 0.72 + 0.28 * sin(TIME * 7.0);
	vec3 col = tex.rgb;
	vec3 final_aura = mix(aura_color.rgb, vec3(1.0, 0.14, 0.22), desperate_flare);

	if (aura_intensity > 0.01 || desperate_flare > 0.01) {
		float glow = max(aura_intensity, desperate_flare * 1.1) * pulse;
		col += final_aura * outline * glow * 1.6;
		a = max(a, outline * clamp(glow, 0.0, 0.85) * alpha_scale);
	}

	col = mix(col, vec3(1.0), flash_white);

	// Procedural anime ember-dissolve death shader
	if (dissolve_amount > 0.001) {
		float n = fract(sin(dot(floor(UV * 36.0), vec2(12.9898, 78.233))) * 43758.5453);
		float n_grad = mix(n, 1.0 - UV.y, 0.35);
		if (n_grad < dissolve_amount) {
			discard;
		}
		float edge_band = smoothstep(dissolve_amount, dissolve_amount + 0.14, n_grad);
		col = mix(dissolve_edge_color.rgb * 1.8, col, edge_band);
	}

	if (a < 0.05) {
		discard;
	}
	ALBEDO = col;
	ALPHA = a;
}
