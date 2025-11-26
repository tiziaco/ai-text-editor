"use client"

import { useRef, useState, MouseEvent } from 'react'
import { FaCaretDown } from 'react-icons/fa'
import { useStorage, useMutation } from '@liveblocks/react'

const markers = Array.from({ length: 83 }, (_, i) => i)

export default function Ruler() {
	const leftMargin = useStorage((root) => root.leftMargin) ?? 56;
	const rightMargin = useStorage((root) => root.rightMargin) ?? 56;

	const setLeftMargin = useMutation(
		({storage}, newLeftMargin: number) => {
			storage.set("leftMargin", newLeftMargin);
		}, [],
	);

	const setRightMargin = useMutation(
		({storage}, newRightMargin: number) => {
			storage.set("rightMargin", newRightMargin);
		}, [],
	);

	// const [leftMargin, setLeftMargin] = useState<number>(56)
	// const [rightMargin, setRightMargin] = useState<number>(56)

	const [isDraggingLeft, setIsDraggingLeft] = useState<boolean>(false)
	const [isDraggingRight, setIsDraggingRight] = useState<boolean>(false)
	const rulerRef = useRef<HTMLDivElement>(null)

	const handleLeftMouseDown = () => {
		setIsDraggingLeft(true)
	}

	const handleRightMouseDown = () => {
		setIsDraggingRight(true)
	}

	const handleMouseMove = (e: MouseEvent) => {
		if ((isDraggingLeft || isDraggingRight) && rulerRef.current) {
			const container = rulerRef.current.querySelector('#ruler-container')
			if (container) {
				const containerRect = container.getBoundingClientRect();
				const relativeX = e.clientX - containerRect.left;
				const rawPosition = Math.max(0, Math.min(relativeX, 816));

				if (isDraggingLeft) {
					const maxLeftPosition = 816 - rightMargin - 100; // Ensure at least 100px gap
					const newLeftPosition = Math.min(rawPosition, maxLeftPosition);
					setLeftMargin(newLeftPosition);
				} else if (isDraggingRight) {
					const maxRightPosition = 816 - (leftMargin + 100);
					const newRightPosition = Math.max(816 - rawPosition, 0);
					const constrainedRightPosition = Math.min(newRightPosition, maxRightPosition);
					setRightMargin(constrainedRightPosition);
				}
			}
		}
	}

	const handleMouseUp = () => {
		setIsDraggingLeft(false)
		setIsDraggingRight(false)
	};

	const handleLeftDoubleClick = () => {
		setLeftMargin(56)
	}

	const handleRightDoubleClick = () => {
		setRightMargin(56)
	}

  return (
	<div
		ref={rulerRef}
		className="w-[816px] mx-auto h-6 border-b border-gray-300 flex items-end relative select-none print:hidden"
		onMouseMove={handleMouseMove}
		onMouseUp={handleMouseUp}
		onMouseLeave={handleMouseUp}
	>
		<div id="ruler-container" className="w-full h-full relative">
			<Marker
				position={leftMargin}
				isLeft={true}
				isDragging={isDraggingLeft}
				onMouseDown={handleLeftMouseDown}
				onDoubleClick={handleLeftDoubleClick}
			/>
			<Marker
				position={rightMargin}
				isLeft={false}
				isDragging={isDraggingRight}
				onMouseDown={handleRightMouseDown}
				onDoubleClick={handleRightDoubleClick}
			/>
			<div className="absolute inset-x0 bottom-0 h-full">
				<div className="relative h-full w-[816px]">
					{markers.map((marker) => {
						const position = (marker * 816) / 82

						return (
							<div
								key={marker}
								className="absolute bottom-0"
								style={{ left: `${position}px` }}
							>
								{marker % 10 === 0 && (
									<>
										<div className="absolute bottom-0 w-px h-2 bg-neutral-500" />
										<span className="absolute bottom-2 text-[10px] text-neutral-500 transform -translate-x-1/2">
											{ marker / 10 + 1}
										</span>
									</>
								)}
								{marker % 5 === 0 && marker % 10 !== 0 && (
									<div className="absolute bottom-0 w-px h-2 bg-neutral-500" />
								)}
								{marker % 5 !== 0 && (
									<div className="absolute bottom-0 w-px h-1 bg-neutral-400" />
								)}
							</div>
						)
					})}
				</div>
			</div>
		</div>
	</div>
  )
} 

interface MarkerProps {
	position: number;
	isLeft: boolean;
	isDragging: boolean;
	onMouseDown: () => void;
	onDoubleClick: () =>  void;
}

export function Marker({ position, isLeft, isDragging, onMouseDown, onDoubleClick }: MarkerProps) {
	return (
		<div
			className="absolute top-0 w-4 h-full cursor-ew-resize z-5 group -ml-2"
			style={{ [isLeft ? "left" : "right"]: `${position}px` }}
			onMouseDown={onMouseDown}
			onDoubleClick={onDoubleClick}
		>
			<FaCaretDown className="absolute left-1/2 top-0 h-full fill-blue-500 transform -translate-x-1/2" />
			<div
				className="absolute left-1/2 top-4 h-full w-1 transform -translate-x-1/2"
				style={{
					height: "100vh",
					width: "1px",
					transform: "scaleX(0.5)",
					backgroundColor: "#3B72F6",
					display: isDragging ? "block" : "none",
				}}
				/>
		</div>
	)
}
