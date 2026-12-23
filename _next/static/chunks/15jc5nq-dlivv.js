(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,82082,e=>{"use strict";var t=e.i(8560),r=e.i(90072);let i={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var a=r;class s{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}let o=new a.OrthographicCamera(-1,1,1,-1,0,1);class l extends a.BufferGeometry{constructor(){super(),this.setAttribute("position",new a.Float32BufferAttribute([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new a.Float32BufferAttribute([0,2,0,0,2,0],2))}}let n=new l;class h{constructor(e){this._mesh=new a.Mesh(n,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,o)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class d extends s{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof r.ShaderMaterial?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=r.UniformsUtils.clone(e.uniforms),this.material=new r.ShaderMaterial({name:void 0!==e.name?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new h(this.material)}render(e,t,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class f extends s{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,r){let i,a,s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0),this.inverse?(i=0,a=1):(i=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,i,0xffffffff),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,0xffffffff),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class u extends s{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class c{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),void 0===t){const i=e.getSize(new r.Vector2);this._width=i.width,this._height=i.height,(t=new r.WebGLRenderTarget(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:r.HalfFloatType})).texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new d(i),this.copyPass.material.blending=r.NoBlending,this.timer=new r.Timer}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);-1!==t&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),void 0===e&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),r=!1;for(let t=0,i=this.passes.length;t<i;t++){let i=this.passes[t];if(!1!==i.enabled){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),i.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),i.needsSwap){if(r){let t=this.renderer.getContext(),r=this.renderer.state.buffers.stencil;r.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),r.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}void 0!==f&&(i instanceof f?r=!0:i instanceof u&&(r=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(void 0===e){let t=this.renderer.getSize(new r.Vector2);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let r=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(r,i),this.renderTarget2.setSize(r,i);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(r,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class m extends s{constructor(e,t,i=null,a=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new r.Color}render(e,t,r){let i,a,s=e.autoClear;e.autoClear=!1,null!==this.overrideMaterial&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),null!==this.clearColor&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),null!==this.clearAlpha&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),!0==this.clearDepth&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),!0===this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),null!==this.clearColor&&e.setClearColor(this._oldClearColor),null!==this.clearAlpha&&e.setClearAlpha(i),null!==this.overrideMaterial&&(this.scene.overrideMaterial=a),e.autoClear=s}}let p={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new r.Color(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class v extends s{constructor(e,t=1,a,s){super(),this.strength=t,this.radius=a,this.threshold=s,this.resolution=void 0!==e?new r.Vector2(e.x,e.y):new r.Vector2(256,256),this.clearColor=new r.Color(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);this.renderTargetBright=new r.WebGLRenderTarget(o,l,{type:r.HalfFloatType,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){const t=new r.WebGLRenderTarget(o,l,{type:r.HalfFloatType,depthBuffer:!1});t.texture.name="UnrealBloomPass.h"+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);const i=new r.WebGLRenderTarget(o,l,{type:r.HalfFloatType,depthBuffer:!1});i.texture.name="UnrealBloomPass.v"+e,i.texture.generateMipmaps=!1,this.renderTargetsVertical.push(i),o=Math.round(o/2),l=Math.round(l/2)}this.highPassUniforms=r.UniformsUtils.clone(p.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new r.ShaderMaterial({uniforms:this.highPassUniforms,vertexShader:p.vertexShader,fragmentShader:p.fragmentShader}),this.separableBlurMaterials=[];const n=[6,10,14,18,22];o=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(n[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new r.Vector2(1/o,1/l),o=Math.round(o/2),l=Math.round(l/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1,this.compositeMaterial.uniforms.bloomFactors.value=[1,.8,.6,.4,.2],this.bloomTintColors=[new r.Vector3(1,1,1),new r.Vector3(1,1,1),new r.Vector3(1,1,1),new r.Vector3(1,1,1),new r.Vector3(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=r.UniformsUtils.clone(i.uniforms),this.blendMaterial=new r.ShaderMaterial({uniforms:this.copyUniforms,vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,premultipliedAlpha:!0,blending:r.AdditiveBlending,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new r.Color,this._oldClearAlpha=1,this._basic=new r.MeshBasicMaterial,this._fsQuad=new h(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(i,a);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(i,a),this.renderTargetsVertical[e].setSize(i,a),this.separableBlurMaterials[e].uniforms.invSize.value=new r.Vector2(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2)}render(e,t,r,i,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let s=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let t=0;t<this.nMips;t++)this._fsQuad.material=this.separableBlurMaterials[t],this.separableBlurMaterials[t].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[t].uniforms.direction.value=v.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[t]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[t].uniforms.colorTexture.value=this.renderTargetsHorizontal[t].texture,this.separableBlurMaterials[t].uniforms.direction.value=v.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[t]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[t];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?e.setRenderTarget(null):e.setRenderTarget(r),this._fsQuad.render(e),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=s}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(i*i))/i);let a=[],s=[];for(let r=1;r<e;r+=2){let i=t[r],o=r+1<e?t[r+1]:0,l=i+o;a.push((r*i+(r+1)*o)/l),s.push(l)}return new r.ShaderMaterial({defines:{KERNEL_PAIRS:a.length},uniforms:{colorTexture:{value:null},invSize:{value:new r.Vector2(.5,.5)},direction:{value:new r.Vector2(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:a},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new r.ShaderMaterial({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}v.BlurDirectionX=new r.Vector2(1,0),v.BlurDirectionY=new r.Vector2(0,1);let g={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class x extends s{constructor(){super(),this.isOutputPass=!0,this.uniforms=r.UniformsUtils.clone(g.uniforms),this.material=new r.RawShaderMaterial({name:g.name,uniforms:this.uniforms,vertexShader:g.vertexShader,fragmentShader:g.fragmentShader}),this._fsQuad=new h(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},r.ColorManagement.getTransfer(this._outputColorSpace)===r.SRGBTransfer&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===r.LinearToneMapping?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===r.ReinhardToneMapping?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===r.CineonToneMapping?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===r.ACESFilmicToneMapping?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===r.AgXToneMapping?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===r.NeutralToneMapping?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===r.CustomToneMapping&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),!0===this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}}var M=e.i(52260),b=e.i(57553);let w=`
float hw_h(vec2 p){
  float a = sin(p.x*.0117+p.y*.021)*.5+sin(p.x*.0291-p.y*.0163+1.3)*.3+sin(p.y*.043+p.x*.0071)*.2;
  float edge = smoothstep(16., 150., abs(p.y));
  float far = smoothstep(120., 420., abs(p.y));
  return (a*.5+.42)*edge*13. + (a*.5+.5)*far*44. - .12;
}`,_=`
uniform float uBend; uniform float uDist;
${w}
vec3 hw_bend(vec3 w){ float d=w.x; w.z += uBend*d*d*.00042; w.y -= d*d*.000045; return w; }`,T=e=>e*e*(3-2*e),y=[{pos:[-31,10.5,-7.5],look:[14,1.2,4.5],fov:36},{pos:[12.5,2.5,18.6],look:[-3.2,2.1,6.6],fov:34},{pos:[-20,5.2,15.4],look:[16,1.6,6.8],fov:40},{pos:[-74,92,8.8],look:[6,0,9.4],fov:38}],C={poster:y[0],close:y[1],rear:y[2],top:y[3],dash:{pos:[3.2,2.65,8.8],look:[40,1,6.6],fov:52},back:{pos:[-12.6,3.3,8.8],look:[-40,.2,7.6],fov:58},side:{pos:[2,2.9,11.6],look:[-14,.6,11.3],fov:60},low:{pos:[21,1.1,13.4],look:[-6,2.7,6.2],fov:30}};async function S(e,i){let a,s,o,l,n,h,d=await (0,b.loadImage)(i.logo),f=new t.WebGLRenderer({canvas:e,antialias:!1,powerPreference:"high-performance"});f.setPixelRatio(Math.min(window.devicePixelRatio,i.mobile?1.5:1.75)),f.toneMapping=r.ACESFilmicToneMapping,f.toneMappingExposure=1.22;let u=new r.Scene,p=new r.PerspectiveCamera(36,1,.3,1600),g=new r.Color("#3f5674");u.fog=new r.FogExp2(g,.0031);let w={uBend:{value:1},uDist:{value:0},uTime:{value:0}},S=(e,t,r="")=>(e.onBeforeCompile=e=>{Object.assign(e.uniforms,w),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${_}`).replace("#include <project_vertex>",`
        vec4 mvPosition = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
        #endif
        vec4 hw_w = modelMatrix * mvPosition;
        /*HW*/
        hw_w.xyz = hw_bend(hw_w.xyz);
        mvPosition = viewMatrix * hw_w;
        gl_Position = projectionMatrix * mvPosition;`),t?.(e)},e.customProgramCacheKey=()=>"hw"+r,e),P=new r.Vector3(.94,.045,-.3).normalize(),R=new r.Mesh(new r.SphereGeometry(1400,48,32),new r.ShaderMaterial({side:r.BackSide,depthWrite:!1,fog:!1,uniforms:{sun:{value:P},uTime:w.uTime},vertexShader:"varying vec3 d; void main(){ d=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
      varying vec3 d; uniform vec3 sun; uniform float uTime;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*n(p); p=p*2.03+7.1; a*=.5; } return s; }
      void main(){
        vec3 v=normalize(d); float y=max(v.y,0.), s=max(dot(v,sun),0.);
        float side=pow(max(dot(normalize(v.xz),normalize(sun.xz))*.5+.5,0.),2.4);
        vec3 c=mix(vec3(.105,.18,.30),vec3(.012,.032,.078),smoothstep(.0,.55,y));
        c=mix(c,mix(vec3(.17,.24,.36),vec3(1.02,.50,.20),side),exp(-y*9.)*.92);
        c+=vec3(.42,.17,.14)*side*exp(-pow((y-.10)*11.,2.))*.5;
        c+=vec3(1.,.55,.22)*pow(s,260.)*1.5+vec3(1.,.5,.2)*pow(s,14.)*.30;
        vec2 uv=v.xz/(y+.12); float cl=smoothstep(.50,.86,fbm(uv*vec2(.75,2.1)+vec2(uTime*.004,0.)));
        c=mix(c,mix(vec3(.10,.15,.25),vec3(1.05,.46,.26),side*exp(-y*3.6)),cl*.62*smoothstep(.015,.13,y));
        float st=step(.9985,h(floor(v.xz/(y+.4)*260.)))*smoothstep(.3,.7,y); c+=st*.5*(1.-cl);
        gl_FragColor=vec4(c,1.);
      }`}));u.add(R);let A=new t.PMREMGenerator(f),B=new r.Scene;B.add(R.clone());let z=A.fromScene(B,0,1,2e3);u.environment=z.texture,u.environmentIntensity=.85,A.dispose();let E=new r.DirectionalLight("#ffb27a",1.7);E.position.copy(P).multiplyScalar(100).setY(26);let F=new r.DirectionalLight("#9dbfee",1.7);F.position.set(-40,34,30),u.add(E,F,new r.HemisphereLight("#6f96cc","#20281f",.9));let D=i.mobile?130:220,N=i.mobile?110:190,I=new r.PlaneGeometry(1500,1100,D,N).rotateX(-Math.PI/2);I.translate(430,0,0);let U=new r.Mesh(I,S(new r.MeshStandardMaterial({color:"#ffffff",roughness:1,envMapIntensity:.3}),e=>{e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>\nvarying vec2 vW; varying vec3 vN2;").replace("#include <beginnormal_vertex>",`
        vec2 hp = position.xz + vec2(uDist, 0.); float e=2.;
        vec3 objectNormal = normalize(vec3(hw_h(hp-vec2(e,0.))-hw_h(hp+vec2(e,0.)), 2.*e, hw_h(hp-vec2(0.,e))-hw_h(hp+vec2(0.,e))));`).replace("/*HW*/","vW = hw_w.xz + vec2(uDist,0.); hw_w.y += hw_h(vW);"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
        varying vec2 vW;
        float fh(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453); }
        float fn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(fh(i),fh(i+vec2(1,0)),f.x),mix(fh(i+vec2(0,1)),fh(i+vec2(1,1)),f.x),f.y); }`).replace("#include <color_fragment>",`#include <color_fragment>
        float warp = fn(vW*.012)*34.;
        vec2 cell = floor((vW+vec2(warp,-warp*.6))/vec2(150.,96.)); float id = fh(cell);
        vec3 g1=vec3(.050,.083,.036), g2=vec3(.092,.112,.044), g3=vec3(.135,.108,.060), g4=vec3(.038,.066,.040);
        vec3 f = id<.35?g1:id<.62?g2:id<.8?g3:g4;
        float ang = fh(cell+3.)*3.14, dF = length(vViewPosition);
        float rows = sin(dot(vW,vec2(cos(ang),sin(ang)))*2.6)*.5+.5;
        f *= mix(1., .62+.62*rows, (1.-smoothstep(60.,240.,dF)));
        vec2 q = fract((vW+vec2(warp,-warp*.6))/vec2(150.,96.)); float ed=min(min(q.x,1.-q.x)*150.,min(q.y,1.-q.y)*96.);
        f = mix(vec3(.15,.105,.07), f, smoothstep(1.5,4.,ed));
        f *= .72+.56*fn(vW*.35);
        vec3 verge = vec3(.052,.076,.033)*(.6+.8*fn(vW*1.7));
        f = mix(verge, f, smoothstep(17.,24.,abs(vW.y)+fn(vW*.1)*4.));
        diffuseColor.rgb = f*1.35;`)},"terrain"));U.frustumCulled=!1,u.add(U);let G=(()=>{let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d");t.fillStyle="#23272d",t.fillRect(0,0,1024,512);let i=t.getImageData(0,0,1024,512),a=7,s=()=>(a=16807*a%0x7fffffff)/0x7fffffff;for(let e=0;e<i.data.length;e+=4){let t=7*Math.exp(-(3*((e/4/1024/512*11-2.35)%1.8)**2)),r=(s()-.5)*20-t;i.data[e]+=r,i.data[e+1]+=r,i.data[e+2]+=r}t.putImageData(i,0,0);let o=512/11;t.fillStyle="#e9edf0",t.fillRect(0,1.25*o,1024,.16*o),t.fillRect(0,8.6*o,1024,.16*o),t.fillRect(0,4.92*o,1024/3,.15*o);let l=new r.CanvasTexture(e);return l.wrapS=r.RepeatWrapping,l.repeat.set(100,1),l.colorSpace=r.SRGBColorSpace,l.anisotropy=f.capabilities.getMaxAnisotropy(),l})(),O=G.clone(),W=new r.PlaneGeometry(1200,11,300,1).rotateX(-Math.PI/2);W.translate(420,.02,0);let L=(e,t,i=!1)=>{let a=new r.Mesh(W,S(new r.MeshStandardMaterial({map:e,roughness:.62,metalness:0,envMapIntensity:.75}),void 0,"road"));return a.position.z=t,i&&(a.scale.z=-1,a.material.side=r.DoubleSide),a.frustumCulled=!1,u.add(a),a};L(G,7.4),L(O,-7.4,!0);let V=[],k=(e,t,i,a)=>{let s=new r.InstancedMesh(e,t,i.length),o=new Float32Array(5*i.length);return i.forEach((e,t)=>o.set([e.x,e.y??0,e.z,e.s??1,e.r??0],5*t)),s.frustumCulled=!1,s.instanceMatrix.setUsage(r.DynamicDrawUsage),u.add(s),V.push({mesh:s,base:o,period:a}),s},H=S(new r.MeshStandardMaterial({color:"#8d98a5",metalness:.85,roughness:.42}),void 0,"std"),Q=new r.BoxGeometry(1200,.3,.07,300,1,1);for(let e of(Q.translate(420,.72,0),[.55,-.55,13.6])){let t=new r.Mesh(Q,H);t.position.z=e,t.frustumCulled=!1,u.add(t)}let j=(e,t)=>Array.from({length:e},(e,r)=>t(r));k(new r.BoxGeometry(.11,.8,.14).translate(0,.4,0),H,[...j(200,e=>({x:4*e,z:0})),...j(200,e=>({x:4*e,z:13.68}))],800),k((0,M.mergeGeometries)([new r.CylinderGeometry(.07,.13,11,8).translate(0,5.5,0),new r.BoxGeometry(.09,.09,3.6).translate(0,10.9,1.7)].map(e=>e.toNonIndexed())),H,j(16,e=>({x:50*e,z:-14.8})),800);let X=S(new r.MeshStandardMaterial({color:"#fff",emissive:"#ffd9a0",emissiveIntensity:9}),void 0,"std");k(new r.BoxGeometry(.34,.06,.75),X,j(16,e=>({x:50*e,z:-11.6,y:10.83})),800);let K=((a=document.createElement("canvas")).width=a.height=128,(o=(s=a.getContext("2d")).createRadialGradient(64,64,0,64,64,64)).addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.25,"rgba(255,255,255,.35)"),o.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=o,s.fillRect(0,0,128,128),new r.CanvasTexture(a)),q=S(new r.MeshBasicMaterial({map:K,color:"#ffb765",transparent:!0,opacity:.17,blending:r.AdditiveBlending,depthWrite:!1}),void 0,"basic");k(new r.PlaneGeometry(26,17).rotateX(-Math.PI/2),q,j(16,e=>({x:50*e,z:-8.4,y:.06})),800);let Y=11,$=()=>(Y=48271*Y%0x7fffffff)/0x7fffffff,Z=(e,t,a)=>{let s=new r.IcosahedronGeometry(1,i.mobile?3:5),o=s.attributes.position;for(let r=0;r<o.count;r++){let i=o.getX(r),a=o.getY(r),s=o.getZ(r),l=1+.16*Math.sin(5*i+7*a)*Math.cos(6*s+3*i)+.09*Math.sin(17*i+13*s)*Math.sin(19*a+7*i);o.setXYZ(r,i*l*e,a*l*t,s*l*e)}return s.translate(0,a,0)},J=(0,M.mergeGeometries)([Z(2.3,1.7,4.2),Z(1.6,1.3,5.4).translate(.9,0,.5),Z(1.5,1.2,4.7).translate(-1.4,0,-.6),new r.CylinderGeometry(.16,.28,3.2,7).toNonIndexed().translate(0,1.6,0)].map(e=>e.index?e.toNonIndexed():e)),ee=(0,M.mergeGeometries)([Z(1.25,4.6,9.4),Z(.9,2.6,13),new r.CylinderGeometry(.13,.24,8,7).toNonIndexed().translate(0,4,0)].map(e=>e.index?e.toNonIndexed():e)),et=S(new r.MeshStandardMaterial({color:"#2b3d22",roughness:1,envMapIntensity:.5}),e=>{e.vertexShader=e.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vO;").replace("#include <begin_vertex>","#include <begin_vertex>\nvO=position;"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vO;
      float t3(vec3 p){ return fract(sin(dot(floor(p),vec3(127.1,311.7,74.7)))*43758.5453); }`).replace("#include <color_fragment>",`#include <color_fragment>
        float lf=t3(vO*5.5), lg=t3(vO*13.);
        float rim=dot(normalize(vNormal),normalize(vViewPosition));
        if(rim < .16+.42*lg && vO.y>3.) discard;
        diffuseColor.rgb*=(.5+.55*lf+.45*lg)*mix(.55,1.25,smoothstep(2.,7.,vO.y));`),e.vertexShader=e.vertexShader.replace("/*HW*/","vec4 hw_o = modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.); hw_w.y += hw_h(hw_o.xz+vec2(uDist,0.));")},"tree"),er=i.mobile?150:340;k(J,et,j(er,()=>{let e=$();return{x:900*$(),z:($()>.45?1:-1)*(21+e*e*230),s:.75+1.1*$(),r:6*$()}}),900),k(ee,et,j(Math.round(.7*er),e=>{let t=Math.floor(e/22);return{x:(137*t%900+e%22*4.2)%900,z:(t%2?1:-1)*(44+53*t%130)+e%2*3,s:.8+.45*$(),r:6*$()}}),900);let ei=((l=document.createElement("canvas")).width=768,l.height=384,(n=l.getContext("2d")).fillStyle="#0b6b43",n.fillRect(0,0,768,384),n.strokeStyle="#fff",n.lineWidth=9,n.strokeRect(17,17,734,350),n.fillStyle="#fff",n.font="700 78px Arial",n.fillText("Porto Ferreira",56,138),n.fillText("Ribeirão Preto",56,280),n.font="700 62px Arial",n.fillText("SP 330",540,212),(h=new r.CanvasTexture(l)).colorSpace=r.SRGBColorSpace,h),ea=S(new r.MeshStandardMaterial({map:ei,roughness:.5,emissive:"#ffffff",emissiveMap:ei,emissiveIntensity:.22}),void 0,"sign");k(new r.PlaneGeometry(5.4,2.7).rotateY(-Math.PI/2),ea,[{x:330,z:23,y:4.3}],900),k((0,M.mergeGeometries)([new r.CylinderGeometry(.09,.09,7.6,8).translate(.08,1.8,-2),new r.CylinderGeometry(.09,.09,7.6,8).translate(.08,1.8,2)]),H,[{x:330,z:23}],900);let es=(0,b.baseMats)();for(let[e,t]of Object.entries(es))S(t,void 0,"glass"===e||/paint|car/i.test(e)?"phys":"std");let eo=(0,b.trailerArt)(d),el=(0,b.trailerArt)(d,!0),en=(0,b.trailerDecals)(eo,el,e=>S(new r.MeshStandardMaterial({map:e,roughness:.4,metalness:.05}),void 0,"decal")),eh=[],ed=S(new r.MeshBasicMaterial({map:K,color:"#ffe7c2",transparent:!0,opacity:.4,blending:r.AdditiveBlending,depthWrite:!1}),void 0,"basic"),ef=S(new r.MeshBasicMaterial({map:K,color:"#ff2a1c",transparent:!0,opacity:.2,blending:r.AdditiveBlending,depthWrite:!1}),void 0,"basic"),eu=S(new r.MeshBasicMaterial({map:K,color:"#000000",transparent:!0,opacity:.85,depthWrite:!1}),void 0,"basic"),ec=(e,t,i,a)=>{let s=new r.Mesh(new r.PlaneGeometry(1.22*(t-i),2.1*a,12,1).rotateX(-Math.PI/2),eu);s.position.set((t+i)/2,.045,0),s.renderOrder=1;let o=s.clone();o.scale.set(.98,1,.75),o.position.y=.05;let l=new r.Mesh(new r.PlaneGeometry(24,7.5,10,1).rotateX(-Math.PI/2),ed);l.position.set(t+9.5,.07,0),l.renderOrder=2;let n=new r.Mesh(new r.PlaneGeometry(6,4.4).rotateX(-Math.PI/2),ef);return n.position.set(i-1.6,.07,0),n.renderOrder=2,e.group.add(s,o,l,n),e},em=(e=!0)=>{let t=(0,b.buildTruck)(es);return e&&t.group.add(en.clone()),ec(t,2.3,-11.8,2.6)},ep=e=>ec((0,b.buildCar)(es,e),2.2,-2.3,1.8),ev=(e,t)=>{-1===t.dir&&(e.group.rotation.y=Math.PI),u.add(e.group),eh.push({v:e,speed:23,rel:0,sway:0,dir:1,len:0,roof:4.1,...t})};ev(em(),{x:0,z:9.35,label:"t07"}),ev(ep("carWhite"),{x:17,z:5.6,rel:.13,sway:7,label:"c12",roof:1.5}),ev(em(),{x:66,z:9.35,rel:.07,sway:5,label:"t03"}),ev(ep("carPaint"),{x:108,z:5.6,rel:.1,sway:9,roof:1.5}),ev(ep("carDark"),{x:-52,z:5.7,rel:.09,sway:6,roof:1.5}),[["car",40,-5.6],["truck",120,-9.3],["car",190,-5.6],["car",250,-9.3],["truck",330,-9.3],["car",390,-5.6],["car",470,-9.3]].slice(0,i.mobile?4:7).forEach(([e,t,r],i)=>ev("truck"===e?em(!1):ep(["carWhite","carDark","carPaint"][i%3]),{x:t,z:r,dir:-1,len:560}));let eg=(e,t,i,a,s,o)=>{let l=new r.PlaneGeometry(i-t,s,160,1).rotateX(-Math.PI/2);l.translate((t+i)/2,.09,e);let n=new r.Mesh(l,new r.ShaderMaterial({transparent:!0,depthWrite:!1,blending:r.AdditiveBlending,uniforms:{...w,col:{value:new r.Color(a)},op:{value:o},x0:{value:t},x1:{value:i}},vertexShader:`${_} varying float vx; varying float vy; varying float vd; void main(){ vx=position.x; vy=uv.y; vec4 w=modelMatrix*vec4(position,1.); w.xyz=hw_bend(w.xyz); vec4 mv=viewMatrix*w; vd=-mv.z; gl_Position=projectionMatrix*mv; }`,fragmentShader:`uniform vec3 col; uniform float op,x0,x1,uTime,uDist; varying float vx,vy,vd;
        void main(){ float e=smoothstep(0.,.42,vy)*smoothstep(1.,.58,vy); float core=smoothstep(.40,.5,vy)*smoothstep(.60,.5,vy);
          float ends=smoothstep(x0,x0+30.,vx)*(1.-smoothstep(x1-60.,x1,vx));
          float dash=vx>3.?smoothstep(.45,.55,fract((vx+uDist)/6.)):1.;
          float pulse=pow(max(0.,1.-abs(fract((vx-uTime*52.)/170.)-.5)*9.),2.);
          float a=(e*.35+core*1.1)*ends*dash*op*(1.+pulse*2.4); gl_FragColor=vec4(col*a*exp(-vd*.0016),a); }`}));return n.frustumCulled=!1,n.renderOrder=3,u.add(n),n},ex=[eg(9.35,-170,2,"#c8d63c",1.5,1),eg(9.35,3,330,"#c8d63c",1,.75),eg(5.6,-120,15,"#5fa8f5",.7,.55)],eM=eh.filter(e=>e.label).map(e=>{let t=new r.Mesh(new r.PlaneGeometry(1,1).rotateX(-Math.PI/2),new r.ShaderMaterial({transparent:!0,depthWrite:!1,blending:r.AdditiveBlending,uniforms:{...w,col:{value:new r.Color("c12"===e.label?"#5fa8f5":"#c8d63c")}},vertexShader:`${_} varying vec2 vu; void main(){ vu=uv*2.-1.; vec4 w=modelMatrix*vec4(position,1.); w.xyz=hw_bend(w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:"uniform vec3 col; uniform float uTime; varying vec2 vu; void main(){ float d=length(vu), t=fract(uTime*.42); float a=smoothstep(.03,.0,abs(d-t*.95))*(1.-t); a+=smoothstep(.02,.0,abs(d-.52))*.45; gl_FragColor=vec4(col*a,a); }"})),i="c12"===e.label?9:24;return t.scale.set(i,1,i*("c12"===e.label?.8:.42)),t.renderOrder=3,t.frustumCulled=!1,u.add(t),{r:t,m:e}}),eb=new r.WebGLRenderTarget(4,4,{type:r.HalfFloatType,samples:i.mobile?2:4}),ew=new c(f,eb);ew.addPass(new m(u,p));let e_=new v(new r.Vector2(256,256),.42,.55,.92);ew.addPass(e_),ew.addPass(new x);let eT=0,ey=0,eC=!1,eS=()=>{let t=e.parentElement.getBoundingClientRect();t.width&&t.height&&(eT=t.width,ey=t.height,eC=eT/ey<.9,f.setSize(eT,ey,!1),ew.setPixelRatio(f.getPixelRatio()),ew.setSize(eT,ey),p.aspect=eT/ey,i.desvio&&eT>=960?p.setViewOffset(eT,ey,i.desvio*eT,0,eT,ey):p.clearViewOffset(),p.updateProjectionMatrix())},eP=new ResizeObserver(eS);eP.observe(e.parentElement),eS();let eR=0,eA=0,eB=0,ez=0,eE=0,eF=0,eD=!0,eN=!1,eI=!1,eU=null,eG=new r.Vector3,eO=new r.Vector3,eW=new r.Vector3,eL=new r.Object3D,eV=()=>{let e=y.length-1,t=Math.min(eA,.9999)*e,r=Math.floor(t),i=T(Math.min(1,Math.max(0,(t-r-.12)/.76))),a=eU??y[r],s=eU??y[r+1];eG.set(...a.pos).lerp(eW.set(...s.pos),i),eO.set(...a.look).lerp(eW.set(...s.look),i);let o=a.fov+(s.fov-a.fov)*i;if(!eU){let e=Math.sin(i*Math.PI);if(eG.y+=e*(0===r?-1.5:2.5),0===r&&(eG.z+=6*e),eG.y+=.35*Math.sin(.33*ez),eG.z+=.6*Math.sin(.21*ez),eG.x+=.8*Math.sin(.17*ez),eC){o*=1.32;let e=Math.max(0,1-3*eA),t=Math.max(0,1-3.2*Math.abs(eA-.33)),r=Math.max(0,1-3.2*Math.abs(eA-.67));eO.x-=9*e-2.7*t,eO.z+=3.4*e,eO.y-=3.6*e+1.9*t+2.4*r}}f.toneMappingExposure=1.22*(eU===C.top?1.75:1+.75*T(Math.max(0,eA-.66)/.34)),p.position.copy(eG),p.fov=o,p.updateProjectionMatrix(),p.lookAt(eO)},ek=e=>{for(let t of(ez+=e,eB+=23*e,w.uTime.value=ez,w.uDist.value=eB,w.uBend.value=.85*Math.sin(.06*ez)+.35,G.offset.x=eB/12%1,O.offset.x=eB/12%1,V)){let e=t.mesh.count;for(let r=0;r<e;r++){let e=5*r,i=(t.base[e]-eB)%t.period;i<-110&&(i+=t.period),i<-110&&(i+=t.period),eL.position.set(i,t.base[e+1],t.base[e+2]),eL.scale.setScalar(t.base[e+3]),eL.rotation.y=t.base[e+4],eL.updateMatrix(),t.mesh.setMatrixAt(r,eL.matrix)}t.mesh.instanceMatrix.needsUpdate=!0}for(let t of eh){let r=t.x+Math.sin(ez*t.rel+t.x)*t.sway;for(let i of(t.dir<0&&(r=((t.x-50*ez)%t.len+t.len)%t.len-90),t.v.group.position.set(r,0,t.z),t.v.wheels))i.rotation.z-=23*e/t.v.radius}for(let{r:e,m:t}of eM)e.position.set(t.v.group.position.x-4.8*("c12"!==t.label),.1,t.z);R.position.set(p.position.x,0,p.position.z),ex[0].material.uniforms.op.value=.8+1.2*eA,ex[1].material.uniforms.op.value=.6+1.3*eA},eH=e=>{if(eF=0,eN)return;let t=Math.min(.05,eE?(e-eE)/1e3:.016);eE=e,eU||(eA+=(eR-eA)*Math.min(1,4.5*t),ek(t)),eV(),i.onLabels&&i.onLabels(eh.filter(e=>e.label).map(e=>{let t=e.v.group.position,r=t.x-.2*("c12"!==e.label);return eW.set(r,e.roof+.25-r*r*45e-6,t.z+w.uBend.value*r*r*42e-5).project(p),{id:e.label,x:(.5*eW.x+.5)*eT,y:(-(.5*eW.y)+.5)*ey,visible:eW.z<1&&1.05>Math.abs(eW.x)&&1.05>Math.abs(eW.y)}})),ew.render(),eI||(eI=!0,i.onReady?.()),eD&&!eU&&(eF=requestAnimationFrame(eH))},eQ=()=>{eF||eN||!eD||document.hidden||(eE=0,eF=requestAnimationFrame(eH))},ej=()=>{document.hidden?(cancelAnimationFrame(eF),eF=0):eQ()};return document.addEventListener("visibilitychange",ej),ek(6.5),eQ(),{setProgress(e){eR=Math.max(0,Math.min(1,e))},setActive(e){eD=e,e?eQ():(cancelAnimationFrame(eF),eF=0)},still(e,t=0){eU=C[e]??null,cancelAnimationFrame(eF),eF=0,eU?(ek(t),eV(),ew.render(),ew.render()):eQ()},dispose(){eN=!0,cancelAnimationFrame(eF),eP.disconnect(),document.removeEventListener("visibilitychange",ej),(0,b.disposeScene)(u),z.dispose(),ew.dispose(),eb.dispose(),f.dispose()}}}e.s(["createHighway",0,S],82082)}]);