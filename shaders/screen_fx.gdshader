shader_type canvas_item;

uniform sampler2D screen_texture : hint_screen_texture, filter_linear_mipmap;
uniform float impact_flash : hint_range(0.0, 1.0) = 0.0;
uniform float invert_impact : hint_range(0.0, 1.0) = 0.0;
uniform float chromatic_strength : hint_range(0.0, 1.0) = 0.0;
uniform float speed_lines : hint_range(0.0, 1.0) = 0.0;
uniform float vignette_strength : hint_range(0.0, 1.0) = 0.0;
uniform vec4 tint_color : source_color = vec4(1.0, 1.0, 1.0, 1.0);

void fragment() {
	vec2 uv = SCREEN_UV;
	vec2 centered = uv - vec2(0.5);
	float dist = length(centered);

	// Chromatic aberration
	vec2 offset = centered * chromatic_strength * 0.032;
	float r = texture(screen_texture, uv + offset).r;
	float g = texture(screen_texture, uv).g;
	float b = texture(screen_texture, uv - offset).b;
	vec3 col = vec3(r, g, b);

	// Monochrome manga impact frame (pure black ink on white negative space)
	if (impact_flash > 0.001) {
		float luma = dot(col, vec3(0.299, 0.587, 0.114));
		float ink = step(0.42, luma);
		if (invert_impact > 0.5) {
			ink = 1.0 - ink;
		}
		col = mix(col, vec3(ink), impact_flash);
	}

	// Radial anime speed lines
	if (speed_lines > 0.001) {
		float angle = atan(centered.y, centered.x);
		float rays = sin(angle * 48.0 + TIME * 28.0) * 0.5 + 0.5;
		float sharp = smoothstep(0.76, 0.96, rays);
		float mask = smoothstep(0.22, 0.62, dist);
		col = mix(col, vec3(1.0), sharp * mask * speed_lines * 0.72);
	}

	// Dramatic JJK narrator vignette
	float vig = smoothstep(0.32, 0.85, dist);
	col = mix(col, col * 0.18, vig * vignette_strength);

	col *= tint_color.rgb;
	COLOR = vec4(col, 1.0);
}
