'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Server, Lock, Mail, ArrowRight, Github } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

import { signIn } from 'next-auth/react'

interface AuthFormProps {
    onLogin: () => void
}

export default function AuthForm({ onLogin }: AuthFormProps) {
    const [isLogin, setIsLogin] = useState(true)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        // Simulated auth
        onLogin()
    }

    const handleOAuthSignIn = (provider: string) => {
        signIn(provider, { callbackUrl: '/' })
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[#030708] relative overflow-hidden">
            {/* Background Orbs */}
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-accent/10 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-500/10 rounded-full blur-[120px] animate-pulse" />

            <Card className="w-full max-w-md bg-card/40 border-border/50 backdrop-blur-2xl shadow-2xl rounded-3xl overflow-hidden relative z-10">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />

                <CardHeader className="space-y-4 pt-8 text-center">
                    <div className="mx-auto w-16 h-16 bg-accent rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(var(--accent),0.3)] rotate-3 hover:rotate-0 transition-transform duration-500">
                        <Server className="text-accent-foreground" size={32} />
                    </div>
                    <div>
                        <CardTitle className="text-3xl font-black tracking-tighter text-foreground uppercase">
                            Predictive<span className="text-accent">Mind</span>
                        </CardTitle>
                        <CardDescription className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mt-1">
                            {isLogin ? 'Access Industrial Intelligence' : 'Create Operator Account'}
                        </CardDescription>
                    </div>
                </CardHeader>

                <CardContent className="space-y-6 px-8">
                    <form id="auth-form" onSubmit={handleSubmit} className="space-y-4">
                        {!isLogin && (
                            <div className="space-y-2">
                                <Label htmlFor="name" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Full Name</Label>
                                <div className="relative group">
                                    <Input
                                        id="name"
                                        placeholder="John Doe"
                                        className="bg-secondary/20 border-border/50 focus:border-accent/50 focus:ring-accent/20 transition-all pl-10 h-11 rounded-xl"
                                    />
                                    <Server className="absolute left-3 top-3.5 w-4 h-4 text-muted-foreground group-focus-within:text-accent transition-colors" />
                                </div>
                            </div>
                        )}

                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground ml-1">Email Terminal</Label>
                            <div className="relative group">
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="operator@mind.os"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="bg-secondary/20 border-border/50 focus:border-accent/50 focus:ring-accent/20 transition-all pl-10 h-11 rounded-xl"
                                    required
                                />
                                <Mail className="absolute left-3 top-3.5 w-4 h-4 text-muted-foreground group-focus-within:text-accent transition-colors" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center px-1">
                                <Label htmlFor="password" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Secure Key</Label>
                                {isLogin && <a href="#" className="text-[10px] font-bold text-accent hover:underline">Forgot?</a>}
                            </div>
                            <div className="relative group">
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="bg-secondary/20 border-border/50 focus:border-accent/50 focus:ring-accent/20 transition-all pl-10 h-11 rounded-xl"
                                    required
                                />
                                <Lock className="absolute left-3 top-3.5 w-4 h-4 text-muted-foreground group-focus-within:text-accent transition-colors" />
                            </div>
                        </div>

                        <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold h-11 rounded-xl shadow-lg shadow-accent/20 group transition-all mt-4">
                            {isLogin ? 'Initialize System' : 'Provision Account'}
                            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </form>

                    <div className="relative py-2">
                        <div className="absolute inset-0 flex items-center px-4">
                            <div className="w-full border-t border-border/50"></div>
                        </div>
                        <div className="relative flex justify-center text-xs">
                            <span className="bg-[#030708] px-2 text-muted-foreground uppercase font-bold tracking-widest text-[10px]">Or Connect Via</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Button
                            variant="outline"
                            onClick={() => handleOAuthSignIn('github')}
                            className="border-border/50 hover:bg-secondary/40 h-11 rounded-xl font-bold gap-2"
                        >
                            <Github className="w-4 h-4" />
                            Github
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => handleOAuthSignIn('google')}
                            className="border-border/50 hover:bg-secondary/40 h-11 rounded-xl font-bold gap-2"
                        >
                            <svg className="w-4 h-4" viewBox="0 0 24 24">
                                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                            Google
                        </Button>
                    </div>
                </CardContent>

                <CardFooter className="pb-8 pt-2 flex justify-center border-t border-border/20 mt-6 bg-secondary/5">
                    <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">
                        {isLogin ? "Don't have an operator key?" : "Already possess system access?"}{' '}
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-accent underline underline-offset-4 hover:text-accent/80 ml-1"
                        >
                            {isLogin ? 'Register New Authority' : 'Authenticate Identity'}
                        </button>
                    </p>
                </CardFooter>
            </Card>

            <div className="absolute bottom-8 left-0 w-full text-center px-4">
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-[0.3em]">
                    Secure Industrial Network • Encrypted Gateway 7.4.2
                </p>
            </div>
        </div>
    )
}
