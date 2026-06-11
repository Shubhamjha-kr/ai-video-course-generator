import React from 'react'
import { Send } from 'lucide-react'

import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupTextarea,
} from "@/components/ui/input-group"

import {
    NativeSelect,
    NativeSelectOption,
} from "@/components/ui/native-select"
import { QUICK_VIDEO_SUGGESTIONS } from '@/data/constant'


const Hero = () => {
    return (
        <div className='flex items-center flex-col mt-20'>
            <div>
                <h2 className='text-4xl font-bold'>Learn Smarter with <span className='text-blue-600'>AI Video Courses</span></h2>
                <p className='text-center text-gray-500 mt-3 text-xl'>Turn Any Topic into a Complete Course</p>
            </div>

            <div className="grid w-full max-w-xl mt-5 gap-6 bg-white z-10
            " >
                <InputGroup>
                    <InputGroupTextarea
                        data-slot="input-group-control"
                        className="flex field-sizing-content min-h-24 w-full resize-none rounded-xl bg-white px-3 py-2.5 text-base transition-[color,box-shadow] outline-none md:text-sm"
                        placeholder="full-course"
                    />
                    <InputGroupAddon align="block-end">
                        <NativeSelect>
                            <NativeSelectOption value="full-course">Full Course</NativeSelectOption>
                            <NativeSelectOption value="quick-explain-video">Quick Explain Video</NativeSelectOption>
                            
                        </NativeSelect>
                        <InputGroupButton className="ml-auto" size="icon-sm" variant="default">
                            <Send />

                        </InputGroupButton>
                    </InputGroupAddon>
                </InputGroup>
            </div>
            <div className='flex gap-5 mt-5 max-w-3xl flex-wrap justify-center '>
                {QUICK_VIDEO_SUGGESTIONS.map((suggestion,index)=>(
                    <h2 className='border rounded-2xl px-2 p-1 text-sm'>{suggestion.title}</h2>
                ))}
            </div>
        </div>


    )
}

export default Hero
