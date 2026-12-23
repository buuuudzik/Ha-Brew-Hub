export async function thumbnail(file){
  if(!file || file.size>20000000 || !/^image\/(jpeg|png|webp|heic|avif)$/i.test(file.type)) throw Error()
  const image=await createImageBitmap(file)
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=192
  const side=Math.min(image.width,image.height)
  canvas.getContext('2d').drawImage(image,(image.width-side)/2,(image.height-side)/2,side,side,0,0,192,192)
  image.close()
  for(const quality of [.84,.65,.45,.25]){
    const photo=canvas.toDataURL('image/jpeg',quality)
    if(photo.length<=24000) return photo
  }
  throw Error()
}
