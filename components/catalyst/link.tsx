import * as Headless from '@headlessui/react'
import NextLink from 'next/link'
import React, { forwardRef } from 'react'

export const Link = forwardRef(function Link(
  { href, ...props }: { href?: string; [key: string]: any },
  ref: React.ForwardedRef<HTMLAnchorElement>
) {
  return (
    <Headless.DataInteractive>
      <NextLink {...props} href={href ?? '#'} ref={ref} />
    </Headless.DataInteractive>
  )
})
