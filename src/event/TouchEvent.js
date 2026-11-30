/*
 * Paper.js - The Swiss Army Knife of Vector Graphics Scripting.
 * http://paperjs.org/
 *
 * Copyright (c) 2011 - 2020, Jürg Lehni & Jonathan Puckey
 * http://juerglehni.com/ & https://puckey.studio/
 *
 * Distributed under the MIT license. See LICENSE file for details.
 *
 * All rights reserved.
 */

/**
 * @name TouchEvent
 *
 * @class The TouchEvent object is received by the {@link Item}'s mouse event
 * handlers {@link Item#onTouchStart}, {@link Item#ontouchDrag},
 * {@link Item#onTouchMove}, {@link Item#onTouchEnd}, {@link Item#onTouchEnter} and
 * {@link Item#onTouchLeave}. The TouchEvent object is the only parameter passed
 * to these functions and contains information about the mouse event.
 *
 * @extends Event
 */
/* global TouchEvent: true */
var TouchEvent = Event.extend(/** @lends TouchEvent# */{
    _class: 'TouchEvent',

    initialize: function TouchEvent(type, event, point, target, delta) {
        this.type = type;
        this.event = event;
        this.point = point;
        this.target = target;
        this.delta = delta;
    },

    /**
     * The type of touch event.
     *
     * @name TouchEvent#type
     * @type String
     * @values 'touchstart', 'touchend', 'touchdrag',
     *     'touchmove', 'touchenter', 'touchleave'
     */

    /**
     * The position of the touch in project coordinates when the event was
     * fired.
     *
     * @name TouchEvent#point
     * @type Point
     */

    /**
     * The item that dispatched the event. It is different from
     * {@link #currentTarget} when the event handler is called during
     * the bubbling phase of the event.
     *
     * @name TouchEvent#target
     * @type Item
     */

    /**
     * The current target for the event, as the event traverses the scene graph.
     * It always refers to the element the event handler has been attached to as
     * opposed to {@link #target} which identifies the element on
     * which the event occurred.
     *
     * @name TouchEvent#currentTarget
     * @type Item
     */

    // DOCS: document TouchEvent#delta
    /**
     * @name TouchEvent#delta
     * @type Point
     */

    /**
     * @return {String} a string representation of the touch event
     */
    toString: function() {
        return "{ type: '" + this.type
                + "', point: " + this.point
                + ', target: ' + this.target
                + (this.delta ? ', delta: ' + this.delta : '')
                + ', modifiers: ' + this.getModifiers()
                + ' }';
    }
});
