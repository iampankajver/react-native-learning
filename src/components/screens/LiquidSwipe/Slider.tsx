import { Dimensions, Image, StatusBar, StyleSheet, Text, View } from "react-native"
import { Slide } from "./LiquidSwipe";
import { FC, ReactElement, useEffect } from "react";
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg";
import Color from "color";
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { MARGIN_WIDTH, Wave } from "./Wave";
import { snapPoint, useVector } from "react-native-redash";

const { width, height } = Dimensions.get("screen");
export const SIZE = width - 75;
export const MIN_LEDGE = 25;
export const WIDTH = width


export const HEADER_HEIGHT = 120;
export const HEIGHT = height - StatusBar.currentHeight - HEADER_HEIGHT

export enum Side {
    NONE = 0,
    LEFT = -1,
    RIGHT = 1
}



export const Slider: FC<{ children: ReactElement, prev: ReactElement, next: ReactElement, setIndex: (index: number) => void, index: number }> & { Swipe: FC<{ slide: Slide }> } = ({ children, prev, next, index, setIndex }) => {
    const left = useVector(0, HEIGHT / 2)
    const right = useVector(0, HEIGHT / 2)
    const zIndex = useSharedValue(100);
    const isTransitioningLeft = useSharedValue(false)
    const isTransitioningRight = useSharedValue(false)
    const activeSide = useSharedValue(Side.NONE)

    const leftStyle = useAnimatedStyle(() => ({
        zIndex: activeSide.value == Side.LEFT ? 100 : 0
    }))


    const gesture = Gesture.Pan().onBegin(({ x }) => {
        if (x < MARGIN_WIDTH) {
            activeSide.value = Side.LEFT
        } else if (x > width - MARGIN_WIDTH) {
            activeSide.value = Side.RIGHT
        } else {
            activeSide.value = Side.NONE
        }
    }).onUpdate(({ x, y }) => {
        if (activeSide.value == Side.LEFT) {
            left.x.value = x
            left.y.value = y
        } else if (activeSide.value == Side.RIGHT) {
            right.x.value = width - x
            right.y.value = y
        }
    }).onEnd(({ x, velocityX, velocityY }) => {
        if (activeSide.value == Side.LEFT) {
            const snapPoints = [MIN_LEDGE, width]
            const dest = snapPoint(x, velocityX, snapPoints)
            isTransitioningLeft.value = dest == width
            left.y.value = withSpring(HEIGHT / 2, { velocity: velocityY })
            left.x.value = withSpring(dest, {
                velocity: velocityX, overshootClamping: isTransitioningLeft.value ? true : false,
                restSpeedThreshold: isTransitioningLeft.value ? 100 : 0.01,
                restDisplacementThreshold: isTransitioningLeft.value ? 100 : 0.01,
            }, () => {
                if (isTransitioningLeft.value) {
                    runOnJS(setIndex)(index - 1)
                }
            })
        } else if (activeSide.value == Side.RIGHT) {
            const snapPoints = [0, width - MIN_LEDGE]
            const dest = snapPoint(x, velocityX, snapPoints)
            isTransitioningRight.value = dest == 0
            right.y.value = withSpring(HEIGHT / 2, { velocity: velocityY })
            right.x.value = withSpring(width - dest, {
                velocity: velocityX,
                overshootClamping: isTransitioningRight.value ? true : false,
                restSpeedThreshold: isTransitioningRight.value ? 100 : 0.01,
                restDisplacementThreshold: isTransitioningRight.value ? 100 : 0.01,
            }, () => {
                if (isTransitioningRight.value) {
                    runOnJS(setIndex)(index + 1)
                }
            })
        }
    })

    useEffect(() => {
        left.x.value = withSpring(MIN_LEDGE)
        right.x.value = withSpring(MIN_LEDGE)
        return () => {
            left.x.value = 0
            right.x.value = 0
        }
    }, [index, left.x, right.y])

    return <GestureDetector gesture={gesture}>
        <Animated.View style={[StyleSheet.absoluteFill]}>
            {children}

            {prev && <Animated.View style={[StyleSheet.absoluteFill, leftStyle]}>
                <Wave position={left} side={Side.LEFT} isTransitioning={isTransitioningLeft}>
                    {prev}
                </Wave>
            </Animated.View>}

            {next && <Animated.View style={[StyleSheet.absoluteFill]} >
                <Wave position={right} side={Side.RIGHT} isTransitioning={isTransitioningRight}>
                    {next}
                </Wave>
            </Animated.View>}

        </Animated.View>

    </GestureDetector>
}

Slider.Swipe = ({ slide }: { slide: Slide }) => {
    const { title, picture, description, color } = slide || {}
    const lightenColor = Color(color).lighten(0.8).toString()
    return <>
        <Svg style={StyleSheet.absoluteFill}>
            <Defs>
                <RadialGradient id="gradient" cx="50%" cy="35%">
                    <Stop offset="0%" stopColor={lightenColor} />
                    <Stop offset="100%" stopColor={color} />
                </RadialGradient>
            </Defs>
            <Rect x={0} y={0} width={width} height={height} fill="url(#gradient)" />
        </Svg>
        <View style={$.container}>
            <Image source={picture} style={$.image} />
            <View>
                <Text style={$.title}>{title}</Text>
                <Text style={$.description}>{description}</Text>
            </View>
        </View>
    </>
}

const $ = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        padding: 75,
        paddingTop: 150,
        alignItems: "center",
    },
    image: {
        width: SIZE,
        height: SIZE,
    },
    title: {
        fontSize: 48,
        color: "white",
        textAlign: "center",
        marginBottom: 16,
        fontFamily: "SFProDisplay-Bold",
    },
    description: {
        fontSize: 18,
        color: "white",
        textAlign: "center",
        fontFamily: "SFProDisplay-Regular",
    },
})