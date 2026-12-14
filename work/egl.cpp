// Minimal Node-API adapter for the King's Landing WebGL subset. Linux and Mesa GLES3.
// Compile with g++ -O2 -fPIC -shared egl.cpp -o egl.node -l:libGLESv2.so.2 -l:libEGL.so.1
#include <cstring>
#include <cstdio>
#include <cstdint>
#include <vector>
#include <string>
using namespace std;
using V=void*;
using U=unsigned int;
using B=unsigned char;
using I=int;
using F=float;
using Fn=V(*)(V,V);
extern "C"{
I napi_get_cb_info(V,V,size_t*,V*,V*,V*);
I napi_get_value_double(V,V,double*);
I napi_get_typedarray_info(V,V,I*,size_t*,V*,V*,size_t*);
I napi_create_function(V,const char*,size_t,Fn,V,V*);
I napi_create_double(V,double,V*);
I napi_get_value_string_utf8(V,V,char*,size_t,size_t*);
I napi_create_string_utf8(V,const char*,size_t,V*);
I napi_set_named_property(V,V,const char*,V);
I napi_throw_error(V,const char*,const char*);
V eglGetPlatformDisplay(U,V,V);U eglInitialize(V,I*,I*);U eglBindAPI(U);
U eglChooseConfig(V,I*,V*,I,I*);V eglCreateContext(V,V,V,I*);
V eglCreatePbufferSurface(V,V,I*);U eglMakeCurrent(V,V,V,V);U eglGetError();
U glGetError();const char* glGetString(U);
void glGetIntegerv(U,I*);void glShaderSource(U,I,const char**,I*);
void glGetShaderiv(U,U,I*);void glGetProgramiv(U,U,I*);
void glGetShaderInfoLog(U,I,I*,char*);void glGetProgramInfoLog(U,I,I*,char*);
I glGetUniformLocation(U,const char*);
void glBufferData(U,intptr_t,V,U);void glDrawBuffers(I,U*);
void glUniformMatrix4fv(I,I,B,F*);void glUniform3fv(I,I,F*);void glUniform4fv(I,I,F*);
void glPixelStorei(U,I);
}
static V num(V e,double x){V a;napi_create_double(e,x,&a);return a;}
static V str(V e,const char*s){V a;napi_create_string_utf8(e,s,strlen(s),&a);return a;}
struct Args{
 V e,v[16]={};
 Args(V env,V info):e(env){size_t n=16;napi_get_cb_info(e,info,&n,v,nullptr,nullptr);}
 double n(I j){double x=0;napi_get_value_double(e,v[j],&x);return x;}
 string s(I j){size_t n=0;napi_get_value_string_utf8(e,v[j],nullptr,0,&n);string r(n,'\0');napi_get_value_string_utf8(e,v[j],r.data(),n+1,&n);return r;}
 V p(I j,size_t *len=nullptr){size_t n=0;V r=nullptr;I type=0;
  napi_get_typedarray_info(e,v[j],&type,&n,&r,nullptr,nullptr);
  if(len)*len=n*(type>=7?4:type>=5?4:type>=3?2:1);return r;}
};
#define FUNC(x) static V js_##x(V e,V i){Args a(e,i);
#define N(x) (I)a.n(x)
#define P(x) a.p(x)
#define RET(x) return num(e,(x));}
#define END return nullptr;}
FUNC(init)
 V d=eglGetPlatformDisplay(0x31DD,nullptr,nullptr),cfg=nullptr;
 I major,minor,count=0;
 I attrs[]={0x3033,1,0x3040,64,0x3024,8,0x3023,8,0x3022,8,0x3021,8,0x3025,24,0x3038};
 if(!d||!eglInitialize(d,&major,&minor)||!eglBindAPI(0x30A0)||!eglChooseConfig(d,attrs,&cfg,1,&count)||!count){
  napi_throw_error(e,nullptr,"No EGL surfaceless GLES3 config");return nullptr;
 }
 I att[]={0x3098,3,0x3038},sz[]={0x3057,N(0),0x3056,N(1),0x3038};
 V ctx=eglCreateContext(d,cfg,nullptr,att),fb=eglCreatePbufferSurface(d,cfg,sz);
 if(!ctx||!fb||!eglMakeCurrent(d,fb,fb,ctx)){napi_throw_error(e,nullptr,"Could not initialize pbuffer");return nullptr;}
 glPixelStorei(0xcf5,1);return str(e,glGetString(0x1f01));}
FUNC(getParameter) I x;glGetIntegerv(N(0),&x);RET(x)
FUNC(getShaderParameter) I x;glGetShaderiv(N(0),N(1),&x);RET(x)
FUNC(getProgramParameter) I x;glGetProgramiv(N(0),N(1),&x);RET(x)
FUNC(getProgramInfoLog) char b[8192]={};glGetProgramInfoLog(N(0),8191,nullptr,b);return str(e,b);}
FUNC(getShaderInfoLog) char b[8192]={};glGetShaderInfoLog(N(0),8191,nullptr,b);return str(e,b);}
FUNC(shaderSource) auto s=a.s(1);auto p=s.c_str();glShaderSource(N(0),1,&p,nullptr);END
FUNC(getUniformLocation) RET(glGetUniformLocation(N(0),a.s(1).c_str()))
FUNC(bufferData) size_t n;V p=a.p(1,&n);glBufferData(N(0),n,p,N(2));END
FUNC(drawBuffers) U v=N(0);glDrawBuffers(1,&v);END
FUNC(uniformMatrix4fv) size_t n;V p=a.p(2,&n);glUniformMatrix4fv(N(0),n/64,0,(F*)p);END
FUNC(uniform3fv) size_t n;V p=a.p(1,&n);glUniform3fv(N(0),n/12,(F*)p);END
FUNC(uniform4fv) size_t n;V p=a.p(1,&n);glUniform4fv(N(0),n/16,(F*)p);END
FUNC(getError) RET(glGetError())

extern "C" void glActiveTexture(U);
FUNC(activeTexture) glActiveTexture(N(0));END
extern "C" void glAttachShader(U,U);
FUNC(attachShader) glAttachShader(N(0),N(1));END
extern "C" void glBindBuffer(U,U);
FUNC(bindBuffer) glBindBuffer(N(0),N(1));END
extern "C" void glBindFramebuffer(U,U);
FUNC(bindFramebuffer) glBindFramebuffer(N(0),N(1));END
extern "C" void glBindTexture(U,U);
FUNC(bindTexture) glBindTexture(N(0),N(1));END
extern "C" void glBindVertexArray(U);
FUNC(bindVertexArray) glBindVertexArray(N(0));END
extern "C" void glBlendFuncSeparate(U,U,U,U);
FUNC(blendFuncSeparate) glBlendFuncSeparate(N(0),N(1),N(2),N(3));END
extern "C" U glCheckFramebufferStatus(U);
FUNC(checkFramebufferStatus) RET(glCheckFramebufferStatus(N(0)))
extern "C" void glClear(U);
FUNC(clear) glClear(N(0));END
extern "C" void glColorMask(B,B,B,B);
FUNC(colorMask) glColorMask(N(0),N(1),N(2),N(3));END
extern "C" void glCompileShader(U);
FUNC(compileShader) glCompileShader(N(0));END
extern "C" U glCreateProgram();
FUNC(createProgram) RET(glCreateProgram())
extern "C" U glCreateShader(U);
FUNC(createShader) RET(glCreateShader(N(0)))
extern "C" void glDeleteShader(U);
FUNC(deleteShader) glDeleteShader(N(0));END
extern "C" void glDepthFunc(U);
FUNC(depthFunc) glDepthFunc(N(0));END
extern "C" void glDepthMask(B);
FUNC(depthMask) glDepthMask(N(0));END
extern "C" void glDisable(U);
FUNC(disable) glDisable(N(0));END
extern "C" void glDrawArrays(U,I,I);
FUNC(drawArrays) glDrawArrays(N(0),N(1),N(2));END
extern "C" void glDrawElements(U,I,U,V);
FUNC(drawElements) glDrawElements(N(0),N(1),N(2),(V)(uintptr_t)N(3));END
extern "C" void glEnable(U);
FUNC(enable) glEnable(N(0));END
extern "C" void glEnableVertexAttribArray(U);
FUNC(enableVertexAttribArray) glEnableVertexAttribArray(N(0));END
extern "C" void glFramebufferTexture2D(U,U,U,U,I);
FUNC(framebufferTexture2D) glFramebufferTexture2D(N(0),N(1),N(2),N(3),N(4));END
extern "C" void glGenerateMipmap(U);
FUNC(generateMipmap) glGenerateMipmap(N(0));END
extern "C" void glLinkProgram(U);
FUNC(linkProgram) glLinkProgram(N(0));END
extern "C" void glPolygonOffset(F,F);
FUNC(polygonOffset) glPolygonOffset(a.n(0),a.n(1));END
extern "C" void glReadBuffer(U);
FUNC(readBuffer) glReadBuffer(N(0));END
extern "C" void glReadPixels(I,I,I,I,U,U,V);
FUNC(readPixels) glReadPixels(N(0),N(1),N(2),N(3),N(4),N(5),P(6));END
extern "C" void glTexImage2D(U,I,I,I,I,I,U,U,V);
FUNC(texImage2D) glTexImage2D(N(0),N(1),N(2),N(3),N(4),N(5),N(6),N(7),P(8));END
extern "C" void glTexParameterf(U,U,F);
FUNC(texParameterf) glTexParameterf(N(0),N(1),a.n(2));END
extern "C" void glTexParameteri(U,U,I);
FUNC(texParameteri) glTexParameteri(N(0),N(1),N(2));END
extern "C" void glTexStorage2D(U,I,U,I,I);
FUNC(texStorage2D) glTexStorage2D(N(0),N(1),N(2),N(3),N(4));END
extern "C" void glTexStorage3D(U,I,U,I,I,I);
FUNC(texStorage3D) glTexStorage3D(N(0),N(1),N(2),N(3),N(4),N(5));END
extern "C" void glTexSubImage2D(U,I,I,I,I,I,U,U,V);
FUNC(texSubImage2D) glTexSubImage2D(N(0),N(1),N(2),N(3),N(4),N(5),N(6),N(7),P(8));END
extern "C" void glTexSubImage3D(U,I,I,I,I,I,I,I,U,U,V);
FUNC(texSubImage3D) glTexSubImage3D(N(0),N(1),N(2),N(3),N(4),N(5),N(6),N(7),N(8),N(9),P(10));END
extern "C" void glUniform1f(I,F);
FUNC(uniform1f) glUniform1f(N(0),a.n(1));END
extern "C" void glUniform1i(I,I);
FUNC(uniform1i) glUniform1i(N(0),N(1));END
extern "C" void glUniform2f(I,F,F);
FUNC(uniform2f) glUniform2f(N(0),a.n(1),a.n(2));END
extern "C" void glUseProgram(U);
FUNC(useProgram) glUseProgram(N(0));END
extern "C" void glVertexAttribPointer(U,I,U,B,I,V);
FUNC(vertexAttribPointer) glVertexAttribPointer(N(0),N(1),N(2),N(3),N(4),(V)(uintptr_t)N(5));END
extern "C" void glViewport(I,I,I,I);
FUNC(viewport) glViewport(N(0),N(1),N(2),N(3));END
extern "C" void glGenVertexArrays(I,U*);extern "C" void glDeleteVertexArrays(I,U*);
FUNC(createVertexArray) U v;glGenVertexArrays(1,&v);RET(v)
FUNC(deleteVertexArray) U v=N(0);glDeleteVertexArrays(1,&v);END
extern "C" void glGenBuffers(I,U*);extern "C" void glDeleteBuffers(I,U*);
FUNC(createBuffer) U v;glGenBuffers(1,&v);RET(v)
FUNC(deleteBuffer) U v=N(0);glDeleteBuffers(1,&v);END
extern "C" void glGenFramebuffers(I,U*);extern "C" void glDeleteFramebuffers(I,U*);
FUNC(createFramebuffer) U v;glGenFramebuffers(1,&v);RET(v)
FUNC(deleteFramebuffer) U v=N(0);glDeleteFramebuffers(1,&v);END
extern "C" void glGenTextures(I,U*);extern "C" void glDeleteTextures(I,U*);
FUNC(createTexture) U v;glGenTextures(1,&v);RET(v)
FUNC(deleteTexture) U v=N(0);glDeleteTextures(1,&v);END
extern "C" V napi_register_module_v1(V e,V out){
 V f;
 napi_create_function(e,"init",4,js_init,nullptr,&f);napi_set_named_property(e,out,"init",f);
 napi_create_function(e,"getParameter",12,js_getParameter,nullptr,&f);napi_set_named_property(e,out,"getParameter",f);
 napi_create_function(e,"getShaderParameter",18,js_getShaderParameter,nullptr,&f);napi_set_named_property(e,out,"getShaderParameter",f);
 napi_create_function(e,"getProgramParameter",19,js_getProgramParameter,nullptr,&f);napi_set_named_property(e,out,"getProgramParameter",f);
 napi_create_function(e,"getProgramInfoLog",17,js_getProgramInfoLog,nullptr,&f);napi_set_named_property(e,out,"getProgramInfoLog",f);
 napi_create_function(e,"getShaderInfoLog",16,js_getShaderInfoLog,nullptr,&f);napi_set_named_property(e,out,"getShaderInfoLog",f);
 napi_create_function(e,"shaderSource",12,js_shaderSource,nullptr,&f);napi_set_named_property(e,out,"shaderSource",f);
 napi_create_function(e,"getUniformLocation",18,js_getUniformLocation,nullptr,&f);napi_set_named_property(e,out,"getUniformLocation",f);
 napi_create_function(e,"bufferData",10,js_bufferData,nullptr,&f);napi_set_named_property(e,out,"bufferData",f);
 napi_create_function(e,"drawBuffers",11,js_drawBuffers,nullptr,&f);napi_set_named_property(e,out,"drawBuffers",f);
 napi_create_function(e,"uniformMatrix4fv",16,js_uniformMatrix4fv,nullptr,&f);napi_set_named_property(e,out,"uniformMatrix4fv",f);
 napi_create_function(e,"uniform3fv",10,js_uniform3fv,nullptr,&f);napi_set_named_property(e,out,"uniform3fv",f);
 napi_create_function(e,"uniform4fv",10,js_uniform4fv,nullptr,&f);napi_set_named_property(e,out,"uniform4fv",f);
 napi_create_function(e,"getError",8,js_getError,nullptr,&f);napi_set_named_property(e,out,"getError",f);
 napi_create_function(e,"activeTexture",13,js_activeTexture,nullptr,&f);napi_set_named_property(e,out,"activeTexture",f);
 napi_create_function(e,"attachShader",12,js_attachShader,nullptr,&f);napi_set_named_property(e,out,"attachShader",f);
 napi_create_function(e,"bindBuffer",10,js_bindBuffer,nullptr,&f);napi_set_named_property(e,out,"bindBuffer",f);
 napi_create_function(e,"bindFramebuffer",15,js_bindFramebuffer,nullptr,&f);napi_set_named_property(e,out,"bindFramebuffer",f);
 napi_create_function(e,"bindTexture",11,js_bindTexture,nullptr,&f);napi_set_named_property(e,out,"bindTexture",f);
 napi_create_function(e,"bindVertexArray",15,js_bindVertexArray,nullptr,&f);napi_set_named_property(e,out,"bindVertexArray",f);
 napi_create_function(e,"blendFuncSeparate",17,js_blendFuncSeparate,nullptr,&f);napi_set_named_property(e,out,"blendFuncSeparate",f);
 napi_create_function(e,"checkFramebufferStatus",22,js_checkFramebufferStatus,nullptr,&f);napi_set_named_property(e,out,"checkFramebufferStatus",f);
 napi_create_function(e,"clear",5,js_clear,nullptr,&f);napi_set_named_property(e,out,"clear",f);
 napi_create_function(e,"colorMask",9,js_colorMask,nullptr,&f);napi_set_named_property(e,out,"colorMask",f);
 napi_create_function(e,"compileShader",13,js_compileShader,nullptr,&f);napi_set_named_property(e,out,"compileShader",f);
 napi_create_function(e,"createProgram",13,js_createProgram,nullptr,&f);napi_set_named_property(e,out,"createProgram",f);
 napi_create_function(e,"createShader",12,js_createShader,nullptr,&f);napi_set_named_property(e,out,"createShader",f);
 napi_create_function(e,"deleteShader",12,js_deleteShader,nullptr,&f);napi_set_named_property(e,out,"deleteShader",f);
 napi_create_function(e,"depthFunc",9,js_depthFunc,nullptr,&f);napi_set_named_property(e,out,"depthFunc",f);
 napi_create_function(e,"depthMask",9,js_depthMask,nullptr,&f);napi_set_named_property(e,out,"depthMask",f);
 napi_create_function(e,"disable",7,js_disable,nullptr,&f);napi_set_named_property(e,out,"disable",f);
 napi_create_function(e,"drawArrays",10,js_drawArrays,nullptr,&f);napi_set_named_property(e,out,"drawArrays",f);
 napi_create_function(e,"drawElements",12,js_drawElements,nullptr,&f);napi_set_named_property(e,out,"drawElements",f);
 napi_create_function(e,"enable",6,js_enable,nullptr,&f);napi_set_named_property(e,out,"enable",f);
 napi_create_function(e,"enableVertexAttribArray",23,js_enableVertexAttribArray,nullptr,&f);napi_set_named_property(e,out,"enableVertexAttribArray",f);
 napi_create_function(e,"framebufferTexture2D",20,js_framebufferTexture2D,nullptr,&f);napi_set_named_property(e,out,"framebufferTexture2D",f);
 napi_create_function(e,"generateMipmap",14,js_generateMipmap,nullptr,&f);napi_set_named_property(e,out,"generateMipmap",f);
 napi_create_function(e,"linkProgram",11,js_linkProgram,nullptr,&f);napi_set_named_property(e,out,"linkProgram",f);
 napi_create_function(e,"polygonOffset",13,js_polygonOffset,nullptr,&f);napi_set_named_property(e,out,"polygonOffset",f);
 napi_create_function(e,"readBuffer",10,js_readBuffer,nullptr,&f);napi_set_named_property(e,out,"readBuffer",f);
 napi_create_function(e,"readPixels",10,js_readPixels,nullptr,&f);napi_set_named_property(e,out,"readPixels",f);
 napi_create_function(e,"texImage2D",10,js_texImage2D,nullptr,&f);napi_set_named_property(e,out,"texImage2D",f);
 napi_create_function(e,"texParameterf",13,js_texParameterf,nullptr,&f);napi_set_named_property(e,out,"texParameterf",f);
 napi_create_function(e,"texParameteri",13,js_texParameteri,nullptr,&f);napi_set_named_property(e,out,"texParameteri",f);
 napi_create_function(e,"texStorage2D",12,js_texStorage2D,nullptr,&f);napi_set_named_property(e,out,"texStorage2D",f);
 napi_create_function(e,"texStorage3D",12,js_texStorage3D,nullptr,&f);napi_set_named_property(e,out,"texStorage3D",f);
 napi_create_function(e,"texSubImage2D",13,js_texSubImage2D,nullptr,&f);napi_set_named_property(e,out,"texSubImage2D",f);
 napi_create_function(e,"texSubImage3D",13,js_texSubImage3D,nullptr,&f);napi_set_named_property(e,out,"texSubImage3D",f);
 napi_create_function(e,"uniform1f",9,js_uniform1f,nullptr,&f);napi_set_named_property(e,out,"uniform1f",f);
 napi_create_function(e,"uniform1i",9,js_uniform1i,nullptr,&f);napi_set_named_property(e,out,"uniform1i",f);
 napi_create_function(e,"uniform2f",9,js_uniform2f,nullptr,&f);napi_set_named_property(e,out,"uniform2f",f);
 napi_create_function(e,"useProgram",10,js_useProgram,nullptr,&f);napi_set_named_property(e,out,"useProgram",f);
 napi_create_function(e,"vertexAttribPointer",19,js_vertexAttribPointer,nullptr,&f);napi_set_named_property(e,out,"vertexAttribPointer",f);
 napi_create_function(e,"viewport",8,js_viewport,nullptr,&f);napi_set_named_property(e,out,"viewport",f);
 napi_create_function(e,"createVertexArray",17,js_createVertexArray,nullptr,&f);napi_set_named_property(e,out,"createVertexArray",f);
 napi_create_function(e,"deleteVertexArray",17,js_deleteVertexArray,nullptr,&f);napi_set_named_property(e,out,"deleteVertexArray",f);
 napi_create_function(e,"createBuffer",12,js_createBuffer,nullptr,&f);napi_set_named_property(e,out,"createBuffer",f);
 napi_create_function(e,"deleteBuffer",12,js_deleteBuffer,nullptr,&f);napi_set_named_property(e,out,"deleteBuffer",f);
 napi_create_function(e,"createFramebuffer",17,js_createFramebuffer,nullptr,&f);napi_set_named_property(e,out,"createFramebuffer",f);
 napi_create_function(e,"deleteFramebuffer",17,js_deleteFramebuffer,nullptr,&f);napi_set_named_property(e,out,"deleteFramebuffer",f);
 napi_create_function(e,"createTexture",13,js_createTexture,nullptr,&f);napi_set_named_property(e,out,"createTexture",f);
 napi_create_function(e,"deleteTexture",13,js_deleteTexture,nullptr,&f);napi_set_named_property(e,out,"deleteTexture",f);
 return out;
}
