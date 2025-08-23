"use client";

import { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AnimatePresence, motion } from 'framer-motion';
import { CornerDownLeft, Loader2, MessageSquare, X } from 'lucide-react';
import type { Message } from '@/lib/types';
import { cn } from '@/lib/utils';
import { chat } from '@/ai/flows/chat';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

const chatSchema = z.object({
  message: z.string().min(1, 'Message cannot be empty.'),
});

type ChatValues = z.infer<typeof chatSchema>;

export function Chat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      content:
        "Hello! I'm your friendly Caring Hearts assistant. How can I help you today? You can ask me about our services, pricing, or anything else.",
    },
  ]);
  const [isPending, setIsPending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const form = useForm<ChatValues>({
    resolver: zodResolver(chatSchema),
    defaultValues: {
      message: '',
    },
  });

  const onSubmit = async (data: ChatValues) => {
    setIsPending(true);
    const userMessage: Message = { role: 'user', content: data.message };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    form.reset();

    try {
      const responseContent = await chat(data.message);
      const modelMessage: Message = {
        role: 'model',
        content: responseContent,
      };
      setMessages((prev) => [...prev, modelMessage]);
    } catch (error: any) {
      console.error('Error fetching chat response:', error);
      const errorMessage: Message = {
        role: 'model',
        content: `Sorry, an error occurred: ${error.message || 'Unknown error'}. Please check the server logs for details.`,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-24 right-6 z-50">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-full right-0 mb-4"
            >
              <Card className="w-[380px] h-[500px] flex flex-col shadow-2xl">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="font-headline text-2xl text-primary">
                    Ask Caring Hearts
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsOpen(false)}
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </CardHeader>
                <CardContent className="flex-grow overflow-hidden">
                  <ScrollArea className="h-full pr-4">
                    <div className="space-y-4">
                      {messages.map((message, index) => (
                        <div
                          key={index}
                          className={cn(
                            'flex gap-3 text-sm',
                            message.role === 'user'
                              ? 'justify-end'
                              : 'justify-start'
                          )}
                        >
                          {message.role === 'model' && (
                            <Avatar className="w-8 h-8">
                              <AvatarFallback>CH</AvatarFallback>
                            </Avatar>
                          )}
                          <div
                            className={cn(
                              'rounded-lg p-3 max-w-[80%]',
                              message.role === 'user'
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-muted'
                            )}
                          >
                            <p>{message.content}</p>
                          </div>
                           {message.role === 'user' && (
                            <Avatar className="w-8 h-8">
                              <AvatarFallback>U</AvatarFallback>
                            </Avatar>
                          )}
                        </div>
                      ))}
                      {isPending && (
                         <div className="flex gap-3 text-sm justify-start">
                           <Avatar className="w-8 h-8">
                              <AvatarFallback>CH</AvatarFallback>
                            </Avatar>
                            <div className="rounded-lg p-3 bg-muted flex items-center">
                               <Loader2 className="h-5 w-5 animate-spin" />
                            </div>
                         </div>
                      )}
                      <div ref={messagesEndRef} />
                    </div>
                  </ScrollArea>
                </CardContent>
                <CardFooter>
                  <Form {...form}>
                    <form
                      onSubmit={form.handleSubmit(onSubmit)}
                      className="flex items-start w-full gap-2"
                    >
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem className="flex-grow">
                            <FormControl>
                              <Textarea
                                {...field}
                                placeholder="Type your message..."
                                className="min-h-[40px] resize-none"
                                rows={1}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    form.handleSubmit(onSubmit)();
                                  }
                                }}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="submit" size="icon" disabled={isPending}>
                        <CornerDownLeft className="h-5 w-5" />
                        <span className="sr-only">Send</span>
                      </Button>
                    </form>
                  </Form>
                </CardFooter>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
        <Button
          size="lg"
          variant="secondary"
          className="rounded-full h-16 w-16 p-4 shadow-2xl"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle Chat"
        >
          {isOpen ? <X className="h-8 w-8" /> : <MessageSquare className="h-8 w-8" />}
        </Button>
      </div>
    </>
  );
}
