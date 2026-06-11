import { SignUp } from '@clerk/nextjs'

export default function Page() {
  return (
    <div className='flex mt-20 h-fill items-center justify-center'>
      <SignUp/>
    </div>
  )
}